import React, { useEffect, useState } from "react";
import { getOrder, completeOrder, processPayment } from "../api";
import { useParams, useNavigate } from "react-router-dom";

export default function BillingScreen() {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [method, setMethod] = useState("cash");
  const navigate = useNavigate();

  const load = () => {
    getOrder(orderId).then((res) => setOrder(res.data));
  };

  useEffect(() => {
    load();
  }, []);

  const generateBill = () => {
    completeOrder(orderId).then(load);
  };

  const payNow = () => {
    processPayment({
      order_id: orderId,
      amount: order.total,
      method,
    }).then(() => navigate("/"));
  };

  if (!order) return <div>Loading...</div>;

  return (
    <div style={{ padding: 20 }}>
      <h1>Billing - Order {orderId}</h1>

      <h2>Items</h2>
      {order.items.map((i) => (
        <div key={i.id}>
          {i.menu_item_name} × {i.quantity} = ₹{i.line_total}
        </div>
      ))}

      <h3>Subtotal: ₹{order.subtotal}</h3>
      <h3>Tax: ₹{order.tax}</h3>
      <h2>Total: ₹{order.total}</h2>

      {order.status === "active" && (
        <button onClick={generateBill}>Generate Bill</button>
      )}

      {order.status === "completed" && (
        <>
          <h3>Select Payment Method</h3>
          <select value={method} onChange={(e) => setMethod(e.target.value)}>
            <option value="cash">Cash</option>
            <option value="card">Card</option>
          </select>
          <br />
          <button onClick={payNow}>Pay & Release Table</button>
        </>
      )}
    </div>
  );
}
