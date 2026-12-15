import test from "node:test";
import assert from "node:assert/strict";
import { createSupabaseClients } from "../src/services/supabaseClients.js";

test("auth session cannot replace the service-role database authorization", async () => {
  const requests = [];
  const userId = "32b7e091-3a7d-4c0f-b272-d78b93280e94";
  const accessToken = [
    "header",
    Buffer.from(JSON.stringify({ exp: Math.floor(Date.now() / 1000) + 3600, sub: userId })).toString("base64url"),
    "signature",
  ].join(".");
  const user = {
    id: userId,
    aud: "authenticated",
    role: "authenticated",
    email: "candidate@example.com",
    app_metadata: { provider: "email", providers: ["email"] },
    user_metadata: {},
    created_at: new Date().toISOString(),
  };
  const fetchImpl = async (input, init = {}) => {
    const url = typeof input === "string" ? input : input.url;
    requests.push({ url, headers: new Headers(init.headers) });
    const body = url.includes("/auth/v1/token")
      ? { access_token: accessToken, token_type: "bearer", expires_in: 3600, refresh_token: "refresh", user }
      : url.includes("/auth/v1/user")
        ? user
        : [];
    return new Response(JSON.stringify(body), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  };
  const clients = createSupabaseClients({
    url: "https://example.supabase.co",
    anonKey: "anon-test-key",
    serviceRoleKey: "service-role-test-key",
    schema: "InterviewAi Codebase",
    fetchImpl,
  });

  assert.notEqual(clients.auth, clients.database);
  const { error } = await clients.auth.auth.signInWithPassword({
    email: user.email,
    password: "example-password",
  });
  assert.equal(error, null);

  await clients.database.from("interview_questions").select("id").limit(1);

  const databaseRequest = requests.find((request) => request.url.includes("/rest/v1/interview_questions"));
  assert.ok(databaseRequest);
  assert.equal(databaseRequest.headers.get("authorization"), "Bearer service-role-test-key");
  assert.equal(databaseRequest.headers.get("accept-profile"), "InterviewAi Codebase");
});
