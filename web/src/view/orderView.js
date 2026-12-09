// 주문 표시 로직 (개발자 B 소유). React 컴포넌트와 테스트가 함께 쓴다.
export function formatMoney(amount, currency) {
  if (typeof amount !== "number" || Number.isNaN(amount)) {
    throw new TypeError(`amount must be a number, got ${amount}`);
  }
  return `${currency} ${amount.toFixed(2)}`;
}

export function orderSummary(order) {
  return {
    title: `Order #${order.id}`,
    status: order.status,
    total: formatMoney(order.total_price, order.currency),
    itemCount: order.items.length,
  };
}
