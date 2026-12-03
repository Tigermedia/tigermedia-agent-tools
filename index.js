const SITE = "https://tigermedia.co.il";
const PRODUCTS = ["assessment", "tigerchat", "tigerapi"];

async function json(path, options) {
  const response = await fetch(new URL(path, SITE), {
    ...options,
    redirect: "error",
    signal: AbortSignal.timeout(10000),
  });
  const result = await response.json();
  if (!response.ok || result._meta?.response_type === "failure") {
    throw new Error(result.error?.message || `Tiger Media request failed (${response.status}).`);
  }
  return result;
}

/** Read all public prices or one of assessment, tigerchat, or tigerapi. */
export function getPricing(product) {
  const path = "/api/v1/pricing";
  if (product === undefined) return json(path);
  if (!PRODUCTS.includes(product)) throw new TypeError("Unknown Tiger Media product.");
  return json(`${path}?product=${product}`);
}

/** Search published product offers, services, and developer documentation. */
export function searchPublicResources(query) {
  if (typeof query !== "string" || !query.trim() || query.length > 500) {
    throw new TypeError("Provide 1 to 500 characters of query text.");
  }
  return json("/ask", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: { text: query } }),
  });
}
