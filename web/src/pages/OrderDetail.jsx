import React, { useEffect, useState } from "react";
import { fetchOrder } from "../api/orders.js";
import { orderSummary } from "../view/orderView.js";

export default function OrderDetail({ id }) {
  const [order, setOrder] = useState(null);
  useEffect(() => { fetchOrder(id).then(setOrder); }, [id]);
  if (!order) return <p>Loading…</p>;
  const s = orderSummary(order);
  return (
    <section>
      <h1>{s.title}</h1>
      <p>Status: {s.status}</p>
      <p>Total: {s.total}</p>
      <p>Items: {s.itemCount}</p>
    </section>
  );
}
