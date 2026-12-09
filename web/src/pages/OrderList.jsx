import React, { useEffect, useState } from "react";
import { fetchOrders } from "../api/orders.js";
import { formatMoney } from "../view/orderView.js";

// 개발자 B가 feat/web-orders에서 새로 만든 주문 목록 화면
export default function OrderList() {
  const [orders, setOrders] = useState([]);
  useEffect(() => { fetchOrders().then(setOrders); }, []);
  const grandTotal = orders.reduce((sum, o) => sum + o.total_price, 0);
  return (
    <table>
      <tbody>
        {orders.map((o) => (
          <tr key={o.id}>
            <td>{o.id}</td>
            <td>{o.status}</td>
            <td>{formatMoney(o.total_price, o.currency)}</td>
          </tr>
        ))}
      </tbody>
      <tfoot><tr><td colSpan={3}>{formatMoney(grandTotal, "USD")}</td></tr></tfoot>
    </table>
  );
}

export function listTotals(orders) {
  return orders.map((o) => formatMoney(o.total_price, o.currency));
}
