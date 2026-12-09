import { test } from "node:test";
import assert from "node:assert/strict";
import { useRealBackend } from "./_backend.mjs";
import { fetchOrder } from "../src/api/orders.js";
import { orderSummary } from "../src/view/orderView.js";

useRealBackend();

test("order detail: API client fetches from the real backend and renders a total", async () => {
  const order = await fetchOrder(1);
  assert.match(orderSummary(order).total, /^[A-Z]{3} \d+\.\d{2}$/);
});
