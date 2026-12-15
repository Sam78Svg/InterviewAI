import test from "node:test";
import assert from "node:assert/strict";
import { buildEvaluationRequest, evaluateAnswer } from "../src/services/answerEvaluator.js";

test("evaluation request supplies question context and explicit grading criteria", () => {
  const request = buildEvaluationRequest({
    question_text: "How would you prevent stale state in an async React callback?",
    question_type: "Scenario-based",
    topic: "React",
    difficulty: "Intermediate",
    maximum_marks: 10,
  }, "I would use a ref or functional state update.");

  assert.equal(request.question.type, "Scenario-based");
  assert.equal(request.question.topic, "React");
  assert.equal(request.question.maximum_marks, 10);
  assert.equal(request.candidate_answer, "I would use a ref or functional state update.");
  assert.match(request.rubric, /factual accuracy/i);
  assert.match(request.rubric, /behavioral answers/i);
  assert.match(request.rubric, /concise answers/i);
});

test("configured Gemini failures are reported instead of returned as demo scores", async () => {
  const previousKey = process.env.GEMINI_API_KEY;
  const previousModel = process.env.GEMINI_MODEL;
  const previousFetch = globalThis.fetch;
  let requestUrl;

  process.env.GEMINI_API_KEY = "test-api-key";
  process.env.GEMINI_MODEL = "gemini-3.1-flash-lite";
  globalThis.fetch = async (input) => {
    requestUrl = typeof input === "string" ? input : input.url;
    return new Response(JSON.stringify({
      error: { message: "Invalid API key", status: "INVALID_ARGUMENT" },
    }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  };

  try {
    await assert.rejects(
      evaluateAnswer({
        question: { question_text: "Explain a closure.", maximum_marks: 10 },
        answerText: "A closure captures variables from its lexical scope.",
        requestId: "test-request",
      }),
      (reason) => reason.status === 502 && reason.code === "AI_EVALUATION_FAILED",
    );
    assert.match(requestUrl, /models\/gemini-3\.1-flash-lite:generateContent/);
  } finally {
    globalThis.fetch = previousFetch;
    if (previousKey === undefined) delete process.env.GEMINI_API_KEY;
    else process.env.GEMINI_API_KEY = previousKey;
    if (previousModel === undefined) delete process.env.GEMINI_MODEL;
    else process.env.GEMINI_MODEL = previousModel;
  }
});
