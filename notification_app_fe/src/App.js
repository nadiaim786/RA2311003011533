import React, { useEffect, useState } from "react";
import { fetchNotifications } from "./utils/api";

const PriorityNotifications = () => {
  const [data, setData] = useState([]);
  const [limit, setLimit] = useState(10);
  const [loading, setLoading] = useState(true);

  const weight = {
    Placement: 3,
    Result: 2,
    Event: 1,
  };

  const loadData = async () => {
    try {
      setLoading(true);

      const notifications = await fetchNotifications();

      console.log("RAW DATA:", notifications);

      if (!Array.isArray(notifications)) {
        setData([]);
        return;
      }

      const sorted = notifications
        .filter(Boolean)
        .sort((a, b) => {
          return (
            (weight[b.Type] || 0) - (weight[a.Type] || 0) ||
            new Date(b.Timestamp) - new Date(a.Timestamp)
          );
        });

      setData(sorted.slice(0, limit));
    } catch (err) {
      console.log("ERROR:", err.message);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [limit]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Priority Notifications</h2>

      <input
        type="number"
        value={limit}
        min="1"
        onChange={(e) => setLimit(Number(e.target.value))}
      />

      {loading ? (
        <p>Loading...</p>
      ) : data.length === 0 ? (
        <p>No notifications found</p>
      ) : (
        data.map((item) => (
          <div
            key={item.ID}
            style={{
              border: "1px solid #ccc",
              margin: "10px",
              padding: "10px",
            }}
          >
            <h3>{item.Type}</h3>
            <p>{item.Message}</p>
            <small>{item.Timestamp}</small>
          </div>
        ))
      )}
    </div>
  );
};

export default PriorityNotifications;