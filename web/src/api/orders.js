// 백엔드 Orders API 클라이언트
export async function fetchOrder(id) {
  const res = await fetch(`/api/orders/${id}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export async function fetchOrders(page = 1) {
  const res = await fetch(`/api/orders?page=${page}`);
  return res.json();
}
