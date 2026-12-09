import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { orderSummary } from "../src/view/orderView.js";

const fx = JSON.parse(readFileSync(process.env.ORDER_FIXTURE, "utf8"));

test("order detail renders a numeric total from the real backend response", () => {
  const s = orderSummary(fx.detail);
  assert.match(s.total, /^[A-Z]{3} \d+\.\d{2}$/);
});
