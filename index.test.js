import assert from "node:assert/strict";
import { test } from "node:test";
import { getPricing, searchPublicResources } from "./index.js";

test("the SDK uses the public endpoints and validates requests", async (t) => {
  const fetch = t.mock.method(globalThis, "fetch", async () => Response.json({ offers: [] }));
  assert.deepEqual(await getPricing("tigerapi"), { offers: [] });
  assert.equal(fetch.mock.calls[0].arguments[0].href, "https://tigermedia.co.il/api/v1/pricing?product=tigerapi");
  await searchPublicResources("webhooks");
  assert.equal(fetch.mock.calls[1].arguments[0].href, "https://tigermedia.co.il/ask");
  assert.deepEqual(JSON.parse(fetch.mock.calls[1].arguments[1].body), { query: { text: "webhooks" } });
  assert.throws(() => getPricing("unknown"), /Unknown/);
  assert.throws(() => searchPublicResources(""), /query text/);
});
