const BASE_URL = "http://localhost:5000";

export async function apiRequest(url, method, body, token) {
  const res = await fetch(BASE_URL + url, {
    method,
    headers: {
      "Content-Type": "application/json",
      authorization: token,
    },
    body: body ? JSON.stringify(body) : null,
  });

  return res.json();
}
