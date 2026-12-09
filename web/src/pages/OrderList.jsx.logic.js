import { formatMoney } from "../view/orderView.js";

// OrderList.jsx와 같은 계산(빌드 없이 테스트하기 위해 분리)
export function listTotals(orders) {
  return orders.map((o) => formatMoney(o.total_price, o.currency));
}
