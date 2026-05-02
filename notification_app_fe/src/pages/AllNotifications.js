// src/pages/AllNotifications.js

import React, { useEffect, useState } from "react";
import { fetchNotifications } from "../utils/api";
import NotificationCard from "../components/NotificationCard";

const AllNotifications = () => {
  const [data, setData] = useState([]);
  const [read, setRead] = useState({});
  const [filter, setFilter] = useState("");

  useEffect(() => {
    loadData();
  }, [filter]);

  const loadData = async () => {
    const res = await fetchNotifications({
      notification_type: filter || undefined,
    });
    setData(res);
  };

  const markRead = (id) => {
    setRead({ ...read, [id]: true });
  };

  return (
    <div>
      <h2>All Notifications</h2>

      <select onChange={(e) => setFilter(e.target.value)}>
        <option value="">All</option>
        <option value="Event">Event</option>
        <option value="Result">Result</option>
        <option value="Placement">Placement</option>
      </select>

      {data.map((item) => (
        <NotificationCard
          key={item.ID}
          data={item}
          isRead={read[item.ID]}
          onClick={() => markRead(item.ID)}
        />
      ))}
    </div>
  );
};

export default AllNotifications;