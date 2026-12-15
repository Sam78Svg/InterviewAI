import { createClient } from "@supabase/supabase-js";

export function createSupabaseClients({ url, anonKey, serviceRoleKey, schema, fetchImpl = fetch }) {
  const schemaAwareFetch = (input, init = {}) => {
    const requestUrl = typeof input === "string" ? input : input.url;
    if (!requestUrl.includes("/rest/v1/")) return fetchImpl(input, init);

    const headers = new Headers(typeof input === "string" ? undefined : input.headers);
    new Headers(init.headers).forEach((value, name) => headers.set(name, value));
    headers.set("Accept-Profile", schema);
    const method = (init.method || (typeof input === "string" ? "GET" : input.method)).toUpperCase();
    if (!["GET", "HEAD"].includes(method)) headers.set("Content-Profile", schema);
    return fetchImpl(input, { ...init, headers });
  };
  const options = {
    db: { schema: "public" },
    auth: {
      autoRefreshToken: false,
      persistSession: false,
      detectSessionInUrl: false,
    },
    global: { fetch: schemaAwareFetch },
  };

  return {
    database: createClient(url, serviceRoleKey, options),
    auth: createClient(url, anonKey || serviceRoleKey, options),
  };
}
