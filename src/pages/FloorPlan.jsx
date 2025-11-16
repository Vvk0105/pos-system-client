import React, { useEffect, useState } from "react";
import { getTables,getActiveOrderByTable } from "../api";
import { useNavigate } from "react-router-dom";

export default function FloorPlan() {
  const [tables, setTables] = useState([]);
  const navigate = useNavigate();

  const handleTableClick = (id) => {
    getActiveOrderByTable(id).then((res) => {
        if (res.data.exists) {
        navigate(`/billing/${res.data.order_id}`);
        } else {
        navigate(`/order/${id}`);
        }
    });
    };
  useEffect(() => {
    loadTables();
  }, []);

  const loadTables = () => {
    getTables().then((res) => setTables(res.data));
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Restaurant Floor Plan</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,150px)",
          gap: "20px",
        }}
      >
        {tables.map((t) => (
          <div
            key={t.id}
            onClick={() => handleTableClick(t.id)}
            style={{
              padding: 20,
              background: t.status === "available" ? "#55efc4" : "#ff7675",
              borderRadius: 10,
              textAlign: "center",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            {t.name}
            <br />
            ({t.status})
          </div>
        ))}
      </div>
    </div>
  );
}
