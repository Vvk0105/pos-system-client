import React, { useEffect, useState } from "react";
import { getMenu, createOrder } from "../api";
import { useNavigate, useParams } from "react-router-dom";

export default function OrderScreen() {
  const { tableId } = useParams();
  const [menu, setMenu] = useState({});
  const [items, setItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getMenu().then((res) => setMenu(res.data));
  }, []);

  const addItem = (menuItem) => {
    const exists = items.find((i) => i.menu_id === menuItem.id);
    if (exists) {
      setItems(
        items.map((i) =>
          i.menu_id === menuItem.id ? { ...i, qty: i.qty + 1 } : i
        )
      );
    } else {
      setItems([...items, { menu_id: menuItem.id, qty: 1, name: menuItem.name, price: menuItem.price }]);
    }
  };

  const subtotal = items.reduce((s, i) => s + i.qty * i.price, 0);

  const submitOrder = () => {
    createOrder({
      table_id: tableId,
      items: items.map((i) => ({ menu_id: i.menu_id, qty: i.qty })),
    }).then((res) => {
      navigate(`/billing/${res.data.order.id}`);
    });
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Order (Table {tableId})</h1>

      <h2>Menu</h2>
      {Object.keys(menu).map((cat) => (
        <div key={cat}>
          <h3>{cat}</h3>
          {menu[cat].map((m) => (
            <div
              key={m.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 8,
              }}
            >
              {m.name} — ₹{m.price}
              <button onClick={() => addItem(m)}>Add</button>
            </div>
          ))}
        </div>
      ))}

      <h2>Order Summary</h2>
      {items.length === 0 && <p>No items added.</p>}
      {items.map((i) => (
        <div
        key={i.menu_id}
        style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}
        >
        <span>
        {i.name} (₹{i.price}) x {i.qty}
        </span>

        <div>
        <button
            onClick={() =>
            setItems(
                items.map((x) =>
                x.menu_id === i.menu_id ? { ...x, qty: x.qty - 1 } : x
                ).filter((x) => x.qty > 0)
            )
            }
            style={{ padding: "5px 10px", marginRight: 5 }}
            >-
        </button>

        <button
            onClick={() =>
            setItems(
                items.map((x) =>
                x.menu_id === i.menu_id ? { ...x, qty: x.qty + 1 } : x
                )
            )
            }
            style={{ padding: "5px 10px" }}
            >+
        </button>
        </div>
    </div>
      ))}

      <h3>Subtotal: ₹{subtotal}</h3>

      <button
        onClick={submitOrder}
        style={{
          marginTop: 20,
          padding: "10px 20px",
          background: "#6c63ff",
          color: "white",
          border: "none",
          borderRadius: 5,
        }}
      >
        Submit Order
      </button>
    </div>
  );
}
