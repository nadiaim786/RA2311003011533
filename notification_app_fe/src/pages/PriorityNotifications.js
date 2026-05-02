import React, { useEffect, useState } from "react";
import { fetchNotifications } from "../utils/api";

const PriorityNotifications = () => {
  const [notifications, setNotifications] = useState([]);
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

      const data = await fetchNotifications();

      console.log("RAW API DATA:", data);

      const list = Array.isArray(data) ? data : [];

      const sorted = list
        .filter(Boolean)
        .sort((a, b) => {
          const priorityDiff =
            (weight[b.Type] || 0) - (weight[a.Type] || 0);

          if (priorityDiff !== 0) return priorityDiff;

          return new Date(b.Timestamp) - new Date(a.Timestamp);
        });

      setNotifications(sorted.slice(0, limit));
    } catch (err) {
      console.log("ERROR:", err.message);
      setNotifications([]);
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

      <div style={{ marginBottom: "10px" }}>
        <label>Top N: </label>
        <input
          type="number"
          value={limit}
          min="1"
          onChange={(e) => setLimit(Number(e.target.value))}
        />
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : notifications.length === 0 ? (
        <p>No notifications found</p>
      ) : (
        notifications.map((item) => (
          <div
            key={item.ID}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "6px",
              background: "#f9f9f9",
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