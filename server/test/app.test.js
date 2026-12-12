import test from "node:test";
import assert from "node:assert/strict";
import app from "../src/app.js";

async function withServer(callback) {
  const server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  const baseUrl = `http://127.0.0.1:${server.address().port}/api/v1`;
  try {
    await callback(baseUrl);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

test("health endpoint reports readiness", async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/health`);
    assert.equal(response.status, 200);
    const body = await response.json();
    assert.equal(body.success, true);
  });
});

test("CORS preflight permits the default local frontend origin", async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/auth/register`, {
      method: "OPTIONS",
      headers: {
        Origin: "http://localhost:5173",
        "Access-Control-Request-Method": "POST",
        "Access-Control-Request-Headers": "content-type",
      },
    });
    assert.equal(response.status, 204);
    assert.equal(response.headers.get("access-control-allow-origin"), "http://localhost:5173");
  });
});

test("demo login and interview workflow work end to end", async () => {
  await withServer(async (baseUrl) => {
    const loginResponse = await fetch(`${baseUrl}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "demo@interviewai.local", password: "demo-pass" }),
    });
    assert.equal(loginResponse.status, 200);
    const login = await loginResponse.json();
    const token = login.data.accessToken;

    const createResponse = await fetch(`${baseUrl}/interviews`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        category: "Technical",
        topics: ["JavaScript"],
        difficulty: "Intermediate",
        experienceLevel: "Mid-level",
        questionTypes: ["Short-answer"],
        questionCount: 2,
        durationMinutes: 15,
      }),
    });
    assert.equal(createResponse.status, 201);
    const created = await createResponse.json();
    const interviewId = created.data.interview.id;
    const questions = created.data.interview.questions;
    assert.notEqual(questions[0].question_text, questions[1].question_text);

    const startResponse = await fetch(`${baseUrl}/interviews/${interviewId}/start`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: "{}",
    });
    assert.equal(startResponse.status, 200);

    const answerResponse = await fetch(`${baseUrl}/interviews/${interviewId}/answer`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ answerText: "A closure retains access to variables in the lexical scope where the function was created." }),
    });
    assert.equal(answerResponse.status, 200);
    const answerBody = await answerResponse.json();
    assert.equal(answerBody.data.awaitingNext, true);
    assert.ok(answerBody.data.evaluation.feedback);
    assert.equal(answerBody.data.messages.at(-1).type, "evaluation");

    const beforeNextResponse = await fetch(`${baseUrl}/interviews/${interviewId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const beforeNext = await beforeNextResponse.json();
    assert.equal(beforeNext.data.interview.currentQuestionIndex, 0);
    assert.equal(beforeNext.data.interview.awaitingNext, true);

    const nextResponse = await fetch(`${baseUrl}/interviews/${interviewId}/next`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: "{}",
    });
    assert.equal(nextResponse.status, 200);
    const nextBody = await nextResponse.json();
    assert.equal(nextBody.data.nextQuestion.question_text, questions[1].question_text);

    const skipResponse = await fetch(`${baseUrl}/interviews/${interviewId}/skip`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: "{}",
    });
    assert.equal(skipResponse.status, 200);
    const skipBody = await skipResponse.json();
    assert.equal(skipBody.data.awaitingNext, true);
    assert.match(skipBody.data.messages.at(-1).content, /skipped/i);

    const finishResponse = await fetch(`${baseUrl}/interviews/${interviewId}/next`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: "{}",
    });
    assert.equal(finishResponse.status, 200);
    const finishBody = await finishResponse.json();
    assert.equal(finishBody.data.completed, true);

    const reportResponse = await fetch(`${baseUrl}/interviews/${interviewId}/complete`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: "{}",
    });
    assert.equal(reportResponse.status, 200);
    const report = await reportResponse.json();
    assert.equal(report.data.report.questionsAnswered, 1);
    assert.equal(report.data.report.questionsSkipped, 1);
  });
});

test("fallback generation does not repeat questions in a full-length session", async () => {
  await withServer(async (baseUrl) => {
    const loginResponse = await fetch(`${baseUrl}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "demo@interviewai.local", password: "demo-pass" }),
    });
    const { data: login } = await loginResponse.json();
    const response = await fetch(`${baseUrl}/interviews`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${login.accessToken}` },
      body: JSON.stringify({
        category: "Technical",
        topics: ["Backend"],
        difficulty: "Intermediate",
        experienceLevel: "Mid-level",
        questionTypes: ["Short-answer"],
        questionCount: 20,
        durationMinutes: 45,
      }),
    });
    assert.equal(response.status, 201);
    const { data } = await response.json();
    const questionTexts = data.interview.questions.map((question) => question.question_text);
    assert.equal(questionTexts.length, 20);
    assert.equal(new Set(questionTexts).size, questionTexts.length);
  });
});

test("repeated failed auth attempts are rate limited with an API error response", async () => {
  await withServer(async (baseUrl) => {
    for (let attempt = 0; attempt < 10; attempt += 1) {
      const response = await fetch(`${baseUrl}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName: "Test User", email: "invalid-email", password: "short" }),
      });
      assert.equal(response.status, 400);
    }

    const response = await fetch(`${baseUrl}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fullName: "Test User", email: "invalid-email", password: "short" }),
    });
    assert.equal(response.status, 429);
    const body = await response.json();
    assert.equal(body.error.code, "RATE_LIMITED");
  });
});
