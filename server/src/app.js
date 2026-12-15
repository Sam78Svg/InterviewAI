import cors from "cors";
import express from "express";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { randomUUID } from "node:crypto";
import { logger } from "./logger.js";
import { DEFAULT_GEMINI_MODEL, evaluateAnswer } from "./services/answerEvaluator.js";
import { createSupabaseClients } from "./services/supabaseClients.js";

const app = express();
const isProduction = process.env.NODE_ENV === "production";
const applicationSchema = "InterviewAi Codebase";
const hasSupabaseConfiguration = Boolean(process.env.SUPABASE_URL || process.env.SUPABASE_SERVICE_ROLE_KEY);
if (hasSupabaseConfiguration && (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY)) {
  throw new Error("Supabase requires both SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.");
}
if (process.env.SUPABASE_URL && !/^https?:\/\//i.test(process.env.SUPABASE_URL)) {
  throw new Error("SUPABASE_URL must be the project's HTTP(S) API URL, not a PostgreSQL connection string.");
}
const supabaseClients =
  hasSupabaseConfiguration
    ? createSupabaseClients({
        url: process.env.SUPABASE_URL,
        anonKey: process.env.SUPABASE_ANON_KEY,
        serviceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY,
        schema: applicationSchema,
      })
    : null;
const supabase = supabaseClients?.database || null;
const supabaseAuth = supabaseClients?.auth || null;

app.use(
  cors({
    origin: process.env.CLIENT_URL ? process.env.CLIENT_URL.split(",").map((value) => value.trim()) : ["http://localhost:5173"],
    credentials: true,
  }),
);
app.use(helmet());
app.use(express.json({ limit: "1mb" }));
app.use((request, response, next) => {
  const startedAt = Date.now();
  request.logId = randomUUID();
  response.setHeader("X-Request-Id", request.logId);
  response.on("finish", () => {
    const details = {
      requestId: request.logId,
      method: request.method,
      path: request.path,
      status: response.statusCode,
      durationMs: Date.now() - startedAt,
    };
    if (response.statusCode >= 500) logger.error("Request failed", details);
    else if (response.statusCode >= 400) logger.warn("Request rejected", details);
    else logger.debug("Request completed", details);
  });
  next();
});
app.use(
  "/api",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 300,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    handler: (request, response) => respondRateLimited(request, response, "api"),
  }),
);

const users = new Map();
const interviews = new Map();
const schedules = new Map();
const templates = new Map();
const demoUserId = "demo-user";

users.set(demoUserId, {
  id: demoUserId,
  email: "demo@interviewai.local",
  full_name: "Demo Candidate",
  experience_level: "Entry-level",
  target_role: "Frontend Developer",
});

const json = (response, data, message, status = 200) =>
  response.status(status).json({ success: true, data, ...(message ? { message } : {}) });

const error = (response, code, message, status = 400) =>
  response.status(status).json({ success: false, error: { code, message } });

function respondRateLimited(request, response, scope) {
  logger.warn("Request rate limit exceeded", {
    requestId: request.logId,
    method: request.method,
    path: request.path,
    scope,
  });
  return response.status(429).json({
    success: false,
    error: { code: "RATE_LIMITED", message: "Too many requests. Please try again later." },
  });
}

const authRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  handler: (request, response) => respondRateLimited(request, response, "auth"),
});

async function authenticate(request, response, next) {
  const token = request.headers.authorization?.replace(/^Bearer\s+/i, "");
  if (!token) return error(response, "UNAUTHORIZED", "Authentication required", 401);

  if (supabase) {
    const { data, error: authError } = await supabaseAuth.auth.getUser(token);
    if (authError || !data.user) return error(response, "UNAUTHORIZED", "Invalid or expired access token", 401);
    request.user = { id: data.user.id, email: data.user.email };
    return next();
  }

  if (!token.startsWith("demo-")) return error(response, "UNAUTHORIZED", "Invalid or expired access token", 401);
  request.user = users.get(demoUserId);
  return next();
}

const questionBank = [
  { topic: "JavaScript", difficulty: "Beginner", question_type: "Short-answer", question_text: "Explain how a closure works in JavaScript.", options: [], maximum_marks: 10 },
  { topic: "JavaScript", difficulty: "Intermediate", question_type: "Short-answer", question_text: "How does the JavaScript event loop coordinate tasks and microtasks?", options: [], maximum_marks: 10 },
  { topic: "JavaScript", difficulty: "Intermediate", question_type: "Descriptive", question_text: "When would you use promises instead of callbacks, and what trade-offs do they introduce?", options: [], maximum_marks: 10 },
  { topic: "JavaScript", difficulty: "Intermediate", question_type: "Scenario-based", question_text: "How would you prevent a stale closure from using outdated state in an asynchronous callback?", options: [], maximum_marks: 10 },
  { topic: "JavaScript", difficulty: "Advanced", question_type: "Descriptive", question_text: "Compare prototypal inheritance with class syntax in JavaScript.", options: [], maximum_marks: 10 },
  { topic: "React", difficulty: "Intermediate", question_type: "Scenario-based", question_text: "How would you prevent unnecessary React component re-renders?", options: [], maximum_marks: 10 },
  { topic: "React", difficulty: "Beginner", question_type: "Short-answer", question_text: "What problem do React keys solve when rendering a list?", options: [], maximum_marks: 10 },
  { topic: "React", difficulty: "Intermediate", question_type: "Descriptive", question_text: "When should state be lifted to a common React parent component?", options: [], maximum_marks: 10 },
  { topic: "React", difficulty: "Intermediate", question_type: "Scenario-based", question_text: "How would you fetch data in a React component while avoiding stale updates after unmount?", options: [], maximum_marks: 10 },
  { topic: "React", difficulty: "Advanced", question_type: "Descriptive", question_text: "Explain the trade-offs between client-side state and server-state caching in a React app.", options: [], maximum_marks: 10 },
  { topic: "Backend", difficulty: "Intermediate", question_type: "Descriptive", question_text: "Describe how you would design a rate-limited REST API.", options: [], maximum_marks: 10 },
  { topic: "Backend", difficulty: "Beginner", question_type: "Short-answer", question_text: "What is the difference between authentication and authorization in an API?", options: [], maximum_marks: 10 },
  { topic: "Backend", difficulty: "Intermediate", question_type: "Scenario-based", question_text: "How would you make a payment endpoint safe to retry after a network timeout?", options: [], maximum_marks: 10 },
  { topic: "Backend", difficulty: "Intermediate", question_type: "Descriptive", question_text: "How would you validate and report errors from an incoming JSON API request?", options: [], maximum_marks: 10 },
  { topic: "Backend", difficulty: "Advanced", question_type: "Descriptive", question_text: "How would you investigate and reduce latency in a backend endpoint that queries several data sources?", options: [], maximum_marks: 10 },
  { topic: "System design", difficulty: "Advanced", question_type: "Descriptive", question_text: "Design a URL-shortening service and explain your scaling strategy.", options: [], maximum_marks: 15 },
  { topic: "System design", difficulty: "Intermediate", question_type: "Descriptive", question_text: "How would you design a notification service that supports retries without sending duplicate notifications?", options: [], maximum_marks: 15 },
  { topic: "System design", difficulty: "Advanced", question_type: "Scenario-based", question_text: "A read-heavy service is slowing down as traffic grows. What architecture changes would you consider?", options: [], maximum_marks: 15 },
  { topic: "System design", difficulty: "Intermediate", question_type: "Descriptive", question_text: "How would you choose between a relational database and a document database for a new service?", options: [], maximum_marks: 15 },
  { topic: "System design", difficulty: "Advanced", question_type: "Descriptive", question_text: "Describe how you would design a queue-based background job system with failure recovery.", options: [], maximum_marks: 15 },
  { topic: "Behavioral", difficulty: "Beginner", question_type: "Scenario-based", question_text: "Tell me about a time you handled disagreement in a team.", options: [], maximum_marks: 10 },
  { topic: "Behavioral", difficulty: "Beginner", question_type: "Scenario-based", question_text: "Tell me about a time you received difficult feedback. What did you do with it?", options: [], maximum_marks: 10 },
  { topic: "Behavioral", difficulty: "Intermediate", question_type: "Scenario-based", question_text: "Describe a project where priorities changed unexpectedly. How did you respond?", options: [], maximum_marks: 10 },
  { topic: "Behavioral", difficulty: "Beginner", question_type: "Scenario-based", question_text: "Give an example of a mistake you made at work or school and how you addressed it.", options: [], maximum_marks: 10 },
  { topic: "Behavioral", difficulty: "Intermediate", question_type: "Scenario-based", question_text: "Tell me about a time you helped a teammate succeed under a tight deadline.", options: [], maximum_marks: 10 },
  { topic: "Problem solving", difficulty: "Beginner", question_type: "Descriptive", question_text: "How do you break an unfamiliar problem into smaller steps before solving it?", options: [], maximum_marks: 10 },
  { topic: "Problem solving", difficulty: "Intermediate", question_type: "Scenario-based", question_text: "How would you debug a feature that works locally but fails intermittently in production?", options: [], maximum_marks: 10 },
  { topic: "Problem solving", difficulty: "Intermediate", question_type: "Descriptive", question_text: "How do you compare two possible solutions when one is faster but harder to maintain?", options: [], maximum_marks: 10 },
  { topic: "Problem solving", difficulty: "Beginner", question_type: "Short-answer", question_text: "What information would you gather before estimating an unfamiliar task?", options: [], maximum_marks: 10 },
  { topic: "Problem solving", difficulty: "Advanced", question_type: "Scenario-based", question_text: "A fix resolves one bug but causes a regression elsewhere. How would you find the cause and reduce risk?", options: [], maximum_marks: 10 },
];

function fallbackQuestion(config, index) {
  const topic = config.topics?.[index % config.topics.length] || questionBank[index % questionBank.length].topic;
  const topicQuestions = questionBank.filter((item) => item.topic.toLowerCase() === topic.toLowerCase());
  const additionalQuestions = [
    `What is a common misconception about ${topic}, and how would you correct it?`,
    `How would you test a solution involving ${topic}?`,
    `How would you troubleshoot unexpected behavior involving ${topic}?`,
    `What trade-offs would you consider when using ${topic}?`,
    `How would you explain an important ${topic} concept to a teammate?`,
    `Describe an edge case involving ${topic} that an implementation should handle.`,
    `How would you review a proposed change involving ${topic}?`,
    `What signals would you use to tell whether a ${topic} solution is working well?`,
    `How would you improve a solution involving ${topic} if its requirements changed?`,
    `Compare two reasonable approaches to a problem involving ${topic}.`,
    `What would you document for a teammate maintaining a ${topic} implementation?`,
    `How would you make a ${topic} solution easier to maintain?`,
    `What failure could occur in a ${topic} implementation, and how would you recover?`,
    `How would you prioritize competing requirements in a ${topic} task?`,
    `Describe how you would break down an unfamiliar ${topic} problem.`,
  ];
  const item = topicQuestions.length
    ? topicQuestions[index] || {
        question_text: additionalQuestions[(index - topicQuestions.length) % additionalQuestions.length],
        question_type: "Scenario-based",
        difficulty: config.difficulty || "Intermediate",
        options: [],
        maximum_marks: 10,
      }
    : {
        question_text: additionalQuestions[index % additionalQuestions.length],
        question_type: "Scenario-based",
        difficulty: config.difficulty || "Intermediate",
        options: [],
        maximum_marks: 10,
      };
  return {
    id: randomUUID(),
    question_number: index + 1,
    question_text: item.question_text,
    question_type: config.questionTypes?.[0] || item.question_type,
    topic,
    difficulty: config.difficulty || item.difficulty,
    options: item.options,
    maximum_marks: item.maximum_marks,
  };
}

async function generateQuestion(config, index, previousQuestions = []) {
  if (!process.env.GEMINI_API_KEY) return fallbackQuestion(config, index);
  try {
    const model = new GoogleGenerativeAI(process.env.GEMINI_API_KEY).getGenerativeModel({
      model: process.env.GEMINI_MODEL || DEFAULT_GEMINI_MODEL,
      generationConfig: { responseMimeType: "application/json" },
    });
    const prompt = `Generate one original interview question as JSON with keys question_text, question_type, topic, difficulty, options, maximum_marks. Do not repeat or paraphrase any previous question. Interview category: ${config.category}. Topics: ${(config.topics || []).join(", ")}. Difficulty: ${config.difficulty}. Experience: ${config.experienceLevel}. Previous questions: ${JSON.stringify(previousQuestions)}. Return no markdown or extra text.`;
    const result = await model.generateContent(prompt);
    const parsed = JSON.parse(result.response.text());
    if (typeof parsed.question_text !== "string" || !parsed.question_text.trim()) {
      throw new Error("Gemini returned a question without question text.");
    }
    const normalized = parsed.question_text.trim().toLowerCase().replace(/\s+/g, " ");
    if (previousQuestions.some((question) => question.trim().toLowerCase().replace(/\s+/g, " ") === normalized)) {
      logger.warn("Gemini repeated an interview question; using a local question fallback", { questionNumber: index + 1 });
      return fallbackQuestion(config, index);
    }
    const maximumMarks = Number(parsed.maximum_marks);
    return {
      ...parsed,
      id: randomUUID(),
      question_number: index + 1,
      question_text: parsed.question_text.trim(),
      options: Array.isArray(parsed.options) ? parsed.options : [],
      maximum_marks: Number.isInteger(maximumMarks) && maximumMarks > 0 ? maximumMarks : 10,
    };
  } catch (reason) {
    logger.warn("Gemini question generation failed; using local question fallback", {
      error: reason.message,
    });
    return fallbackQuestion(config, index);
  }
}

async function databaseData(query, operation) {
  const { data, error: databaseError } = await query;
  if (databaseError) {
    const reason = new Error(`${operation}: ${databaseError.message}`);
    reason.status = 500;
    reason.databaseCode = databaseError.code;
    throw reason;
  }
  return data;
}

async function assertApplicationSchemaAvailable() {
  if (!supabase) return;
  await databaseData(
    supabase.from("profiles").select("id").limit(1),
    "Supabase schema check failed",
  );
}

function respondDatabaseNotReady(request, response, reason) {
  logger.warn("Supabase application schema is unavailable", {
    requestId: request.logId,
    databaseCode: reason.databaseCode,
    error: reason.message,
  });
  return error(
    response,
    "DATABASE_NOT_READY",
    "Apply the database migration and expose InterviewAi Codebase in Supabase API settings",
    503,
  );
}

async function saveProfile(user, values = {}) {
  if (!supabase || !user?.id) return;
  await databaseData(
    supabase.from("profiles").upsert(
      {
        id: user.id,
        full_name: values.full_name || user.user_metadata?.full_name || null,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "id", ignoreDuplicates: true },
    ),
    "Could not create user profile",
  );
}

async function appendSessionMessages(session, messages) {
  if (!messages.length) return;
  if (supabase) {
    await databaseData(
      supabase.from("chat_messages").insert(
        messages.map((message, index) => ({
          id: message.id,
          session_id: session.id,
          sender_role: message.role,
          message_type: message.type || "text",
          message_content: message.type === "evaluation" ? JSON.stringify(message.evaluation) : message.content,
          question_id: message.questionId || null,
          sequence_number: session.messages.length + index,
          idempotency_key: message.id,
          created_at: message.createdAt,
        })),
      ),
      "Could not save interview messages",
    );
  }
  session.messages.push(...messages);
}

async function updateInterviewRow(session, values) {
  if (!supabase) return;
  await databaseData(
    supabase.from("interview_sessions")
      .update({ ...values, updated_at: new Date().toISOString() })
      .eq("id", session.id)
      .eq("user_id", session.userId),
    "Could not update interview session",
  );
}

function mapEvaluation(row, mode = "ai") {
  return {
    score: row.score,
    maximum_marks: row.maximum_marks,
    accuracy: row.accuracy,
    clarity: row.clarity,
    technical_understanding: row.technical_understanding,
    strengths: row.strengths || [],
    weaknesses: row.weaknesses || [],
    feedback: row.feedback || "",
    model_answer: row.model_answer || "",
    evaluation_mode: mode,
  };
}

async function findInterview(id, userId) {
  if (!supabase) {
    const session = interviews.get(id);
    return session?.userId === userId ? session : null;
  }

  const schema = supabase;
  const sessionRow = await databaseData(
    schema.from("interview_sessions").select("*").eq("id", id).eq("user_id", userId).maybeSingle(),
    "Could not load interview",
  );
  if (!sessionRow) return null;

  const [questionRows, answerRows, messageRows, reportRow] = await Promise.all([
    databaseData(schema.from("interview_questions").select("*").eq("session_id", id).order("question_number"), "Could not load questions"),
    databaseData(schema.from("user_answers").select("*").eq("session_id", id).order("submitted_at"), "Could not load answers"),
    databaseData(schema.from("chat_messages").select("*").eq("session_id", id).order("sequence_number"), "Could not load messages"),
    databaseData(schema.from("interview_reports").select("*").eq("session_id", id).maybeSingle(), "Could not load report"),
  ]);
  const evaluationRows = answerRows.length
    ? await databaseData(
        schema.from("answer_evaluations").select("*").in("answer_id", answerRows.map((answer) => answer.id)),
        "Could not load answer evaluations",
      )
    : [];
  const evaluationsByAnswer = new Map(evaluationRows.map((row) => [row.answer_id, row]));
  const evaluationModes = new Map();
  const answers = answerRows.map((row) => {
    const evaluationRow = evaluationsByAnswer.get(row.id);
    const evaluation = evaluationRow ? mapEvaluation(evaluationRow) : null;
    return {
      id: row.id,
      questionId: row.question_id,
      answerText: row.answer_text,
      score: evaluation?.score || 0,
      evaluation,
      submittedAt: row.submitted_at,
    };
  });
  const evaluationByQuestion = new Map(answers.filter((answer) => answer.evaluation).map((answer) => [answer.questionId, answer.evaluation]));
  const messages = messageRows.map((row) => {
    let evaluation;
    let content = row.message_content;
    if (row.message_type === "evaluation") {
      try {
        evaluation = JSON.parse(row.message_content);
        evaluationModes.set(row.question_id, evaluation.evaluation_mode);
        content = evaluation.feedback || "";
      } catch {
        evaluation = evaluationByQuestion.get(row.question_id);
      }
    }
    if (evaluation && evaluationModes.has(row.question_id)) {
      evaluation.evaluation_mode = evaluationModes.get(row.question_id);
    }
    return {
      id: row.id,
      role: row.sender_role,
      type: row.message_type,
      content,
      ...(evaluation ? { evaluation } : {}),
      questionId: row.question_id,
      createdAt: row.created_at,
    };
  });
  const questions = questionRows.map((row) => ({
    id: row.id,
    question_number: row.question_number,
    question_text: row.question_text,
    question_type: row.question_type,
    topic: row.topic,
    difficulty: row.difficulty,
    options: row.options || [],
    maximum_marks: row.maximum_marks,
  }));
  const currentQuestion = questions[sessionRow.current_question_index];
  const awaitingNext = Boolean(currentQuestion && messages.some(
    (message) => message.questionId === currentQuestion.id && ["evaluation", "skip"].includes(message.type),
  ));
  const session = {
    id: sessionRow.id,
    userId: sessionRow.user_id,
    title: sessionRow.title,
    status: sessionRow.status,
    configurationSnapshot: sessionRow.configuration_snapshot || {},
    questions,
    currentQuestionIndex: sessionRow.current_question_index,
    answers,
    skippedQuestions: messages.filter((message) => message.type === "skip").map((message) => message.questionId),
    awaitingNext,
    messages,
    createdAt: sessionRow.created_at,
    startedAt: sessionRow.started_at,
    expiresAt: sessionRow.expires_at,
    completedAt: sessionRow.completed_at,
    ...(reportRow ? { report: {
      overallScore: reportRow.overall_score,
      totalMarks: reportRow.total_marks,
      percentage: reportRow.percentage,
      questionsAnswered: reportRow.questions_answered,
      questionsSkipped: reportRow.questions_skipped,
      strengths: reportRow.strengths || [],
      weaknesses: reportRow.weaknesses || [],
      recommendations: reportRow.recommendations || [],
      finalFeedback: reportRow.final_feedback,
    } } : {}),
  };
  interviews.set(id, session);
  return session;
}

async function listInterviews(userId) {
  if (!supabase) {
    return [...interviews.values()].filter((item) => item.userId === userId).reverse();
  }
  const rows = await databaseData(
    supabase.from("interview_sessions")
      .select("id")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(50),
    "Could not load interview history",
  );
  return Promise.all(rows.map((row) => findInterview(row.id, userId)));
}

app.get("/api/health", (_request, response) =>
  json(response, { status: "healthy", demoMode: !supabase }, "InterviewAI server is running"),
);
app.get("/api/v1/health", (_request, response) =>
  json(response, { status: "healthy", demoMode: !supabase }, "InterviewAI server is running"),
);
app.get("/api/v1/ready", async (_request, response) => {
  if (supabase) {
    try {
      await assertApplicationSchemaAvailable();
    } catch (reason) {
      return respondDatabaseNotReady(_request, response, reason);
    }
  }
  return json(response, {
    status: "ready",
    database: supabase ? "connected" : "demo",
    ai: process.env.GEMINI_API_KEY ? "configured" : "fallback",
  });
});

app.post("/api/v1/auth/register", authRateLimit, async (request, response) => {
  const { fullName, email, password } = request.body;
  if (!fullName || !email || password?.length < 8) {
    return error(response, "VALIDATION_ERROR", "Provide a name and a password of at least 8 characters");
  }
  if (supabase) {
    try {
      await assertApplicationSchemaAvailable();
    } catch (reason) {
      return respondDatabaseNotReady(request, response, reason);
    }
    const { data, error: authError } = await supabaseAuth.auth.signUp({ email, password, options: { data: { full_name: fullName } } });
    if (authError) {
      logger.warn("Supabase registration rejected", {
        requestId: request.logId,
        status: authError.status,
        code: authError.code,
        error: authError.message,
      });
      const alreadyExists =
        authError.code === "user_already_exists" ||
        authError.code === "email_exists" ||
        /already (?:been )?(?:registered|exists)/i.test(authError.message);
      const emailRateLimited =
        authError.status === 429 || authError.code === "over_email_send_rate_limit";
      const upstreamClientError =
        Number.isInteger(authError.status) && authError.status >= 400 && authError.status < 500;
      return error(
        response,
        alreadyExists ? "ACCOUNT_EXISTS" : emailRateLimited ? "RATE_LIMITED" : "AUTH_ERROR",
        emailRateLimited
          ? "Supabase temporarily limited signup emails. Wait before trying again, or configure custom SMTP for your Supabase project."
          : authError.message,
        alreadyExists ? 409 : emailRateLimited ? 429 : upstreamClientError ? authError.status : 400,
      );
    }
    if (data.user) await saveProfile(data.user, { full_name: fullName });
    return json(response, {
      user: data.user,
      accessToken: data.session?.access_token || null,
      requiresEmailConfirmation: Boolean(data.user && !data.session),
    }, "Registration successful", 201);
  }
  users.set(email, { id: randomUUID(), email, full_name: fullName, experience_level: "Entry-level", target_role: "Frontend Developer" });
  return json(response, { user: users.get(email), accessToken: `demo-${randomUUID()}` }, "Demo account ready", 201);
});

app.post("/api/v1/auth/login", authRateLimit, async (request, response) => {
  const { email, password } = request.body;
  if (!email || password?.length < 8) return error(response, "VALIDATION_ERROR", "Valid email and password are required");
  if (supabase) {
    try {
      await assertApplicationSchemaAvailable();
    } catch (reason) {
      return respondDatabaseNotReady(request, response, reason);
    }
    const { data, error: authError } = await supabaseAuth.auth.signInWithPassword({ email, password });
    if (authError) {
      logger.warn("Supabase login rejected", {
        requestId: request.logId,
        status: authError.status,
        code: authError.code,
        error: authError.message,
      });
      return error(response, "AUTH_ERROR", authError.message, 401);
    }
    await saveProfile(data.user);
    return json(response, { user: data.user, accessToken: data.session?.access_token, refreshToken: data.session?.refresh_token });
  }
  const user = users.get(email) || users.get(demoUserId);
  return json(response, { user, accessToken: `demo-${randomUUID()}`, refreshToken: null });
});

app.post("/api/v1/auth/logout", authenticate, (_request, response) => json(response, null, "Logged out"));
app.post("/api/v1/auth/refresh", authRateLimit, (request, response) => json(response, { accessToken: supabase ? request.body.refreshToken : `demo-${randomUUID()}` }));
app.post("/api/v1/auth/forgot-password", authRateLimit, (request, response) => json(response, null, "If the account exists, password reset instructions have been sent"));
app.post("/api/v1/auth/reset-password", authRateLimit, (_request, response) => json(response, null, "Password reset accepted"));
app.get("/api/v1/auth/me", authenticate, async (request, response) => {
  if (!supabase) return json(response, { user: users.get(request.user.id) || request.user });
  const profile = await databaseData(
    supabase.from("profiles").select("*").eq("id", request.user.id).maybeSingle(),
    "Could not load user profile",
  );
  json(response, { user: { ...request.user, ...profile } });
});

app.get("/api/v1/profile", authenticate, async (request, response) => {
  if (!supabase) return json(response, { profile: users.get(request.user.id) || users.get(demoUserId) });
  await saveProfile({ id: request.user.id });
  const profile = await databaseData(
    supabase.from("profiles").select("*").eq("id", request.user.id).single(),
    "Could not load profile",
  );
  json(response, { profile: { ...profile, email: request.user.email } });
});
app.patch("/api/v1/profile", authenticate, async (request, response) => {
  if (supabase) {
    const editableFields = ["full_name", "avatar_url", "education", "graduation_year", "experience_level", "target_role"];
    const updates = Object.fromEntries(editableFields.filter((field) => field in request.body).map((field) => [field, request.body[field]]));
    if ("graduation_year" in updates) {
      if (updates.graduation_year === "") {
        updates.graduation_year = null;
      } else {
        const graduationYear = Number(updates.graduation_year);
        if (!Number.isInteger(graduationYear) || graduationYear < 1900 || graduationYear > 2100) {
          return error(response, "VALIDATION_ERROR", "Graduation year must be a valid year between 1900 and 2100");
        }
        updates.graduation_year = graduationYear;
      }
    }
    updates.updated_at = new Date().toISOString();
    await saveProfile({ id: request.user.id });
    const profile = await databaseData(
      supabase.from("profiles").update(updates).eq("id", request.user.id).select("*").single(),
      "Could not update profile",
    );
    return json(response, { profile: { ...profile, email: request.user.email } });
  }
  const current = users.get(request.user.id) || users.get(demoUserId);
  const profile = { ...current, ...request.body, id: current.id };
  users.set(current.id, profile);
  return json(response, { profile });
});
app.delete("/api/v1/profile", authenticate, async (request, response) => {
  if (!supabase) {
    users.delete(request.user.id);
    return json(response, null, "Profile deleted");
  }
  const { error: deleteError } = await supabase.auth.admin.deleteUser(request.user.id);
  if (deleteError) return error(response, "PROFILE_DELETE_FAILED", deleteError.message, 500);
  return json(response, null, "Profile deleted");
});

app.get("/api/v1/dashboard/overview", authenticate, async (request, response) => {
  const owned = await listInterviews(request.user.id);
  const completed = owned.filter((item) => item.status === "completed");
  json(response, {
    totalSessions: owned.length,
    completedSessions: completed.length,
    averageScore: completed.length ? Math.round(completed.reduce((sum, item) => sum + (item.report?.percentage || 0), 0) / completed.length) : 0,
    questionsAnswered: owned.reduce((sum, item) => sum + item.answers.length, 0),
  });
});
app.get("/api/v1/dashboard/activity", authenticate, async (request, response) => {
  const activity = (await listInterviews(request.user.id)).slice(0, 6);
  json(response, { activity });
});
app.get("/api/v1/dashboard/recommendations", authenticate, (_request, response) =>
  json(response, { recommendations: ["Practice JavaScript closures", "Improve STAR-format behavioral answers", "Review React state and effects"] }),
);

app.get("/api/v1/templates", authenticate, (request, response) => json(response, { templates: [...templates.values()].filter((item) => item.userId === request.user.id) }));
app.post("/api/v1/templates", authenticate, (request, response) => {
  const template = { id: randomUUID(), userId: request.user.id, created_at: new Date().toISOString(), ...request.body };
  templates.set(template.id, template);
  json(response, { template }, "Template created", 201);
});
app.get("/api/v1/templates/:id", authenticate, (request, response) => json(response, { template: templates.get(request.params.id) }));

app.post("/api/v1/interviews", authenticate, async (request, response) => {
  const config = request.body;
  if (!config.category || !config.topics?.length) return error(response, "VALIDATION_ERROR", "Category and at least one topic are required");
  const count = Math.min(Math.max(Number(config.questionCount) || 5, 1), 20);
  const questions = [];
  for (let index = 0; index < count; index += 1) {
    questions.push(await generateQuestion(config, index, questions.map((question) => question.question_text)));
  }
  const session = {
    id: randomUUID(),
    userId: request.user.id,
    title: config.title || `${config.category} - ${config.topics[0]} Interview`,
    status: "draft",
    configurationSnapshot: config,
    questions,
    currentQuestionIndex: 0,
    answers: [],
    skippedQuestions: [],
    awaitingNext: false,
    messages: [],
    createdAt: new Date().toISOString(),
  };
  if (supabase) {
    const schema = supabase;
    await databaseData(
      schema.from("interview_sessions").insert({
        id: session.id,
        user_id: session.userId,
        title: session.title,
        category: config.category,
        configuration_snapshot: config,
        current_question_index: 0,
        total_questions: questions.length,
        status: session.status,
        created_at: session.createdAt,
      }),
      "Could not save interview session",
    );
    try {
      await databaseData(
        schema.from("interview_questions").insert(questions.map((question) => ({
          id: question.id,
          session_id: session.id,
          question_number: question.question_number,
          question_text: question.question_text,
          question_type: question.question_type,
          topic: question.topic,
          difficulty: question.difficulty,
          options: question.options,
          maximum_marks: question.maximum_marks,
        }))),
        "Could not save interview questions",
      );
    } catch (reason) {
      await databaseData(
        schema.from("interview_sessions").delete().eq("id", session.id).eq("user_id", session.userId),
        "Could not roll back incomplete interview setup",
      );
      throw reason;
    }
  }
  interviews.set(session.id, session);
  json(response, { interview: session }, "Interview created", 201);
});
app.get("/api/v1/interviews", authenticate, async (request, response) => {
  const own = await listInterviews(request.user.id);
  json(response, { interviews: own });
});
app.get("/api/v1/interviews/:id", authenticate, async (request, response) => {
  const session = await findInterview(request.params.id, request.user.id);
  if (!session) return error(response, "NOT_FOUND", "Interview not found", 404);
  json(response, { interview: session });
});
app.post("/api/v1/interviews/:id/start", authenticate, async (request, response) => {
  const session = await findInterview(request.params.id, request.user.id);
  if (!session) return error(response, "NOT_FOUND", "Interview not found", 404);
  if (session.status === "in_progress") return json(response, { interview: session });
  if (session.status !== "draft") return error(response, "INVALID_STATE", "This interview cannot be started");
  if (!session.questions.length) return error(response, "INVALID_STATE", "This interview has no questions");
  const startedAt = new Date();
  const expiresAt = new Date(Date.now() + (session.configurationSnapshot.durationMinutes || 30) * 60 * 1000);
  const message = {
    id: randomUUID(),
    role: "assistant",
    content: session.questions[0].question_text,
    questionId: session.questions[0].id,
    createdAt: startedAt.toISOString(),
  };
  await updateInterviewRow(session, {
    status: "in_progress",
    started_at: startedAt.toISOString(),
    expires_at: expiresAt.toISOString(),
  });
  await appendSessionMessages(session, [message]);
  session.status = "in_progress";
  session.startedAt = startedAt.toISOString();
  session.expiresAt = expiresAt.toISOString();
  json(response, { interview: session });
});

app.post("/api/v1/interviews/:id/answer", authenticate, async (request, response) => {
  const session = await findInterview(request.params.id, request.user.id);
  if (!session) return error(response, "NOT_FOUND", "Interview not found", 404);
  if (session.status !== "in_progress") return error(response, "INVALID_STATE", "Interview is not active");
  if (session.awaitingNext) return error(response, "INVALID_STATE", "Press Next before answering another question");
  const question = session.questions[session.currentQuestionIndex];
  if (!question) return error(response, "INVALID_STATE", "No active question");
  const answerText = String(request.body.answerText || "").trim().slice(0, 10000);
  if (!answerText) return error(response, "VALIDATION_ERROR", "Answer is required");
  const evaluation = await evaluateAnswer({
    question,
    answerText,
    requestId: request.logId,
  });
  const answer = {
    id: randomUUID(),
    questionId: question.id,
    answerText,
    score: evaluation.score,
    evaluation,
    submittedAt: new Date().toISOString(),
  };
  const answerMessage = { id: randomUUID(), role: "user", content: answerText, questionId: question.id, createdAt: answer.submittedAt };
  const evaluationMessage = {
      id: randomUUID(),
      role: "assistant",
      type: "evaluation",
      content: evaluation.feedback,
      evaluation,
      questionId: question.id,
      createdAt: answer.submittedAt,
  };
  if (supabase) {
    const schema = supabase;
    await databaseData(
      schema.from("user_answers").insert({
        id: answer.id,
        session_id: session.id,
        question_id: question.id,
        answer_text: answerText,
        submitted_at: answer.submittedAt,
      }),
      "Could not save interview answer",
    );
    await databaseData(
      schema.from("answer_evaluations").insert({
        answer_id: answer.id,
        score: evaluation.score,
        maximum_marks: evaluation.maximum_marks,
        accuracy: evaluation.accuracy,
        clarity: evaluation.clarity,
        technical_understanding: evaluation.technical_understanding,
        strengths: evaluation.strengths,
        weaknesses: evaluation.weaknesses,
        feedback: evaluation.feedback,
        model_answer: evaluation.model_answer,
      }),
      "Could not save answer evaluation",
    );
  }
  session.answers.push(answer);
  await appendSessionMessages(session, [answerMessage, evaluationMessage]);
  session.awaitingNext = true;
  logger.debug("Interview answer evaluated", {
    requestId: request.logId,
    interviewId: session.id,
    questionNumber: question.question_number,
    evaluationMode: evaluation.evaluation_mode,
  });
  json(response, { answer, evaluation, messages: session.messages, awaitingNext: true });
});

app.post("/api/v1/interviews/:id/hint", authenticate, async (request, response) => {
  const session = await findInterview(request.params.id, request.user.id);
  if (!session) return error(response, "NOT_FOUND", "Interview not found", 404);
  const question = session.questions[session.currentQuestionIndex];
  const hint = `Structure your answer around the key concepts for ${question?.topic || "this topic"}, then give one concrete example.`;
  const message = {
    id: randomUUID(),
    role: "assistant",
    type: "hint",
    content: hint,
    questionId: question?.id,
    createdAt: new Date().toISOString(),
  };
  await appendSessionMessages(session, [message]);
  json(response, { hint, messages: session.messages });
});
app.post("/api/v1/interviews/:id/skip", authenticate, async (request, response) => {
  const session = await findInterview(request.params.id, request.user.id);
  if (!session) return error(response, "NOT_FOUND", "Interview not found", 404);
  if (session.status !== "in_progress") return error(response, "INVALID_STATE", "Interview is not active");
  if (session.awaitingNext) return error(response, "INVALID_STATE", "Press Next before moving on");
  const question = session.questions[session.currentQuestionIndex];
  if (!question) return error(response, "INVALID_STATE", "No active question");
  const createdAt = new Date().toISOString();
  const message = {
    id: randomUUID(),
    role: "assistant",
    type: "skip",
    content: "Question skipped. Select Next when you are ready to continue.",
    questionId: question.id,
    createdAt,
  };
  await appendSessionMessages(session, [message]);
  session.skippedQuestions.push(question.id);
  session.awaitingNext = true;
  json(response, { messages: session.messages, awaitingNext: true });
});
app.post("/api/v1/interviews/:id/next", authenticate, async (request, response) => {
  const session = await findInterview(request.params.id, request.user.id);
  if (!session) return error(response, "NOT_FOUND", "Interview not found", 404);
  if (session.status !== "in_progress") return error(response, "INVALID_STATE", "Interview is not active");
  if (!session.awaitingNext) return error(response, "INVALID_STATE", "Submit an answer or skip the current question first");

  const nextIndex = session.currentQuestionIndex + 1;
  const nextQuestion = session.questions[nextIndex] || null;
  const completed = !nextQuestion;
  const updates = {
    current_question_index: nextIndex,
    ...(completed ? { status: "completed", completed_at: new Date().toISOString() } : {}),
  };
  await updateInterviewRow(session, updates);
  let nextMessage;
  if (nextQuestion) {
    nextMessage = {
      id: randomUUID(),
      role: "assistant",
      content: nextQuestion.question_text,
      questionId: nextQuestion.id,
      createdAt: new Date().toISOString(),
    };
    await appendSessionMessages(session, [nextMessage]);
  }
  session.awaitingNext = false;
  session.currentQuestionIndex = nextIndex;
  if (completed) {
    session.status = "completed";
    session.completedAt = updates.completed_at;
  }
  json(response, {
    messages: session.messages,
    nextQuestion,
    currentQuestionIndex: session.currentQuestionIndex,
    completed,
  });
});
app.post("/api/v1/interviews/:id/pause", authenticate, async (request, response) => {
  const session = await findInterview(request.params.id, request.user.id);
  if (!session) return error(response, "NOT_FOUND", "Interview not found", 404);
  await updateInterviewRow(session, { status: "paused" });
  session.status = "paused";
  json(response, { interview: session });
});
app.post("/api/v1/interviews/:id/resume", authenticate, async (request, response) => {
  const session = await findInterview(request.params.id, request.user.id);
  if (!session) return error(response, "NOT_FOUND", "Interview not found", 404);
  await updateInterviewRow(session, { status: "in_progress" });
  session.status = "in_progress";
  json(response, { interview: session });
});
app.post("/api/v1/interviews/:id/complete", authenticate, async (request, response) => {
  const session = await findInterview(request.params.id, request.user.id);
  if (!session) return error(response, "NOT_FOUND", "Interview not found", 404);
  if (session.status !== "completed") return error(response, "INVALID_STATE", "Finish all interview questions before viewing the report");
  const totalMarks = session.questions.reduce((sum, question) => sum + question.maximum_marks, 0);
  const earned = session.answers.reduce((sum, answer) => sum + answer.score, 0);
  const percentage = totalMarks ? Math.round((earned / totalMarks) * 100) : 0;
  session.status = "completed";
  session.completedAt = new Date().toISOString();
  session.report = {
    overallScore: earned,
    totalMarks,
    percentage,
    questionsAnswered: session.answers.length,
    questionsSkipped: session.skippedQuestions.length,
    strengths: ["Clear attempt to explain concepts", "Consistent participation"],
    weaknesses: ["Add more concrete examples", "Use more structured explanations"],
    recommendations: ["Practice one role-specific question daily", "Review the missed topic before the next session"],
  };
  if (supabase) {
    await databaseData(
      supabase.from("interview_reports").upsert({
        session_id: session.id,
        user_id: session.userId,
        overall_score: session.report.overallScore,
        total_marks: session.report.totalMarks,
        percentage: session.report.percentage,
        questions_answered: session.report.questionsAnswered,
        questions_skipped: session.report.questionsSkipped,
        strengths: session.report.strengths,
        weaknesses: session.report.weaknesses,
        recommendations: session.report.recommendations,
        final_feedback: session.report.finalFeedback || "Interview completed. Review the question feedback and keep practicing.",
      }, { onConflict: "session_id" }),
      "Could not save interview report",
    );
  }
  json(response, { report: session.report });
});
app.get("/api/v1/interviews/:id/messages", authenticate, async (request, response) => {
  const session = await findInterview(request.params.id, request.user.id);
  if (!session) return error(response, "NOT_FOUND", "Interview not found", 404);
  json(response, { messages: session.messages });
});
app.get("/api/v1/interviews/:id/report", authenticate, async (request, response) => {
  const session = await findInterview(request.params.id, request.user.id);
  if (!session) return error(response, "NOT_FOUND", "Interview not found", 404);
  json(response, { report: session.report || null });
});
app.delete("/api/v1/interviews/:id", authenticate, async (request, response) => {
  const session = await findInterview(request.params.id, request.user.id);
  if (!session) return error(response, "NOT_FOUND", "Interview not found", 404);
  if (supabase) {
    await databaseData(
      supabase.from("interview_sessions").delete().eq("id", session.id).eq("user_id", request.user.id),
      "Could not delete interview",
    );
  }
  interviews.delete(request.params.id);
  json(response, null, "Interview deleted");
});

app.post("/api/v1/schedules", authenticate, (request, response) => {
  const schedule = { id: randomUUID(), userId: request.user.id, status: "scheduled", createdAt: new Date().toISOString(), ...request.body };
  schedules.set(schedule.id, schedule);
  json(response, { schedule }, "Interview scheduled", 201);
});
app.get("/api/v1/schedules", authenticate, (request, response) => json(response, { schedules: [...schedules.values()].filter((item) => item.userId === request.user.id) }));

app.get("/api/v1/analytics/overview", authenticate, async (request, response) => {
  const owned = await listInterviews(request.user.id);
  const completed = owned.filter((item) => item.status === "completed");
  json(response, {
    totalSessions: owned.length,
    completedSessions: completed.length,
    averageScore: completed.length ? Math.round(completed.reduce((sum, item) => sum + (item.report?.percentage || 0), 0) / completed.length) : 0,
  });
});
app.get("/api/v1/analytics/topics", authenticate, (_request, response) => json(response, { topics: [{ topic: "JavaScript", score: 72 }, { topic: "React", score: 68 }, { topic: "Backend", score: 61 }] }));
app.get("/api/v1/analytics/progress", authenticate, (_request, response) => json(response, { progress: [55, 62, 68, 74, 71, 82] }));
app.get("/api/v1/analytics/difficulty", authenticate, (_request, response) => json(response, { difficulty: { Beginner: 3, Intermediate: 4, Advanced: 1 } }));
app.get("/api/v1/analytics/recommendations", authenticate, (_request, response) => json(response, { recommendations: ["Practice system design trade-offs", "Prepare two STAR examples"] }));

app.get("/api/v1/questions", authenticate, (_request, response) => json(response, { questions: questionBank }));
app.get("/api/v1/questions/topics", authenticate, (_request, response) => json(response, { topics: [...new Set(questionBank.map((item) => item.topic))] }));
app.post("/api/v1/questions/practice", authenticate, (request, response) => {
  const topic = request.body.topic;
  const question = questionBank.find((item) => item.topic === topic) || questionBank[0];
  json(response, { question });
});

app.use((request, response) => error(response, "NOT_FOUND", `Route ${request.method} ${request.path} not found`, 404));
app.use((reason, request, response, _next) => {
  const status = reason.status || 500;
  if (reason.databaseCode === "PGRST106") {
    return respondDatabaseNotReady(request, response, reason);
  }
  logger.error("Unhandled API error", {
    requestId: request.logId,
    error: reason.message,
    ...(isProduction ? {} : { stack: reason.stack }),
  });
  error(response, reason.code || "INTERNAL_ERROR", isProduction ? "An unexpected error occurred" : reason.message || "Internal server error", status);
});

export default app;
