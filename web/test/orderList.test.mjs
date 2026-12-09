import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { listTotals } from "../src/pages/OrderList.jsx.logic.js";

const fx = JSON.parse(readFileSync(process.env.ORDER_FIXTURE, "utf8"));

test("order list renders numeric totals from the real backend response", () => {
  for (const t of listTotals(fx.list)) assert.match(t, /^[A-Z]{3} \d+\.\d{2}$/);
});
