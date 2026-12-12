const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1";

export function getAccessToken() {
  const token = localStorage.getItem("interviewai_token");
  if (token === "undefined" || token === "null") {
    localStorage.removeItem("interviewai_token");
    return null;
  }
  return token;
}

export async function api(path, options = {}) {
  const token = getAccessToken();
  try {
    const response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    });
    const payload = await response.json().catch(() => ({ success: false, error: { message: "Invalid server response" } }));
    if (!response.ok) {
      const requestId = response.headers.get("X-Request-Id");
      console.error("[InterviewAI API]", {
        path,
        status: response.status,
        requestId,
        message: payload.error?.message || "Request failed",
      });
      throw new Error(payload.error?.message || "Something went wrong");
    }
    return payload.data;
  } catch (reason) {
    if (!(reason instanceof Error) || reason.message === "Failed to fetch") {
      console.error("[InterviewAI API] Network request failed", { path, message: reason.message });
    }
    throw reason;
  }
}
