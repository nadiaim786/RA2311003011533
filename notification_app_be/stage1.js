const axios = require("axios");
const Log = require("../logging_middleware/log");

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJuaTY2OTdAc3JtaXN0LmVkdS5pbiIsImV4cCI6MTc3NzcwMTI2MiwiaWF0IjoxNzc3NzAwMzYyLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiYjdmYmU0MjQtNWJhYy00NjU2LWFmZDQtMTQwOWYyMGNkNTdiIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoibmFkaWEgaW1yYW4iLCJzdWIiOiI1OGFjZGNiOC1jNjJlLTQ2M2YtYTg3ZS1jNDkyN2MwMDdhOGEifSwiZW1haWwiOiJuaTY2OTdAc3JtaXN0LmVkdS5pbiIsIm5hbWUiOiJuYWRpYSBpbXJhbiIsInJvbGxObyI6InJhMjMxMTAwMzAxMTUzMyIsImFjY2Vzc0NvZGUiOiJRa2JweEgiLCJjbGllbnRJRCI6IjU4YWNkY2I4LWM2MmUtNDYzZi1hODdlLWM0OTI3YzAwN2E4YSIsImNsaWVudFNlY3JldCI6IllLSFF2Tk1DWFJacFZrc2oifQ.wT3qcS6jRjauKKTf4XWyn_fQHvFbQRcmbbv1oBVRe98";

const weightMap = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

const getTopNotifications = async () => {
  try {
    const res = await axios.get(
      "http://20.207.122.201/evaluation-service/notifications",
      {
        headers: { Authorization: `Bearer ${TOKEN}` },
      }
    );

    console.log("FULL RESPONSE:", res.data);

    let notifications = res.data.notifications;

    if (!notifications) {
      console.log("No notifications found!");
      return;
    }

    notifications.sort((a, b) => {
      if (weightMap[b.Type] !== weightMap[a.Type]) {
        return weightMap[b.Type] - weightMap[a.Type];
      }
      return new Date(b.Timestamp) - new Date(a.Timestamp);
    });

    const top10 = notifications.slice(0, 10);

    console.log("TOP 10:");
    console.log(JSON.stringify(top10, null, 2));

    await Log("backend", "info", "service", "Top notifications fetched", TOKEN);

  } catch (err) {
    console.error("ERROR:", err.response?.data || err.message);

    await Log("backend", "error", "service", err.message, TOKEN);
  }
};

// 🔥 IMPORTANT: call the function
getTopNotifications();