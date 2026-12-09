import { test } from "node:test";
import assert from "node:assert/strict";
import { useRealBackend } from "./_backend.mjs";
import { fetchOrders } from "../src/api/orders.js";
import { listTotals } from "../src/pages/OrderList.jsx.logic.js";

useRealBackend();

test("order list: API client fetches a non-empty list from the real backend", async () => {
  const orders = await fetchOrders();
  assert.ok(Array.isArray(orders) && orders.length > 0, "주문 목록이 비어 있거나 배열이 아니다");
  for (const t of listTotals(orders)) assert.match(t, /^[A-Z]{3} \d+\.\d{2}$/);
});
