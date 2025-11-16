import React, { useEffect, useState } from "react";
import { getActiveOrders } from "../api";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getActiveOrders().then((res) => setOrders(res.data));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Active Orders</h1>

      {orders.map((o) => (
        <div
          key={o.id}
          style={{
            border: "1px solid #ddd",
            marginBottom: 10,
            padding: 10,
            borderRadius: 5,
          }}
        >
          <strong>Table:</strong> {o.table_name} <br />
          <strong>Items:</strong> {o.items.length} <br />
          <strong>Subtotal:</strong> ₹{o.subtotal}
          <br />
          <button onClick={() => navigate(`/billing/${o.id}`)}>
            View / Bill
          </button>
        </div>
      ))}
    </div>
  );
}
