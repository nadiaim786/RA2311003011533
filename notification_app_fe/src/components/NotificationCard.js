import React from "react";

const NotificationCard = ({ data }) => {
  if (!data) return null;

  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "10px",
        margin: "10px",
        borderRadius: "5px",
      }}
    >
      <h3>{data.Type}</h3>
      <p>{data.Message}</p>
      <small>{data.Timestamp}</small>
    </div>
  );
};

export default NotificationCard;