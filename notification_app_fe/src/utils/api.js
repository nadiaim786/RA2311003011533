import axios from "axios";

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJuaTY2OTdAc3JtaXN0LmVkdS5pbiIsImV4cCI6MTc3NzcwNzM5MCwiaWF0IjoxNzc3NzA2NDkwLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiZjM4YjQ1ZDctNjUyMS00ZjJlLThkZDgtMGU1MzJlMjE3OTZjIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoibmFkaWEgaW1yYW4iLCJzdWIiOiI1OGFjZGNiOC1jNjJlLTQ2M2YtYTg3ZS1jNDkyN2MwMDdhOGEifSwiZW1haWwiOiJuaTY2OTdAc3JtaXN0LmVkdS5pbiIsIm5hbWUiOiJuYWRpYSBpbXJhbiIsInJvbGxObyI6InJhMjMxMTAwMzAxMTUzMyIsImFjY2Vzc0NvZGUiOiJRa2JweEgiLCJjbGllbnRJRCI6IjU4YWNkY2I4LWM2MmUtNDYzZi1hODdlLWM0OTI3YzAwN2E4YSIsImNsaWVudFNlY3JldCI6IllLSFF2Tk1DWFJacFZrc2oifQ.5uDrG4dOV3EL4YbPTvYhChOs1ZcpSOtD8h3_-ulMO6Q";

export const fetchNotifications = async () => {
  try {
    const res = await axios.get(
      "http://20.207.122.201/evaluation-service/notifications",
      {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      }
    );

    console.log("API RESPONSE:", res.data);

    return res.data.notifications || [];
  } catch (err) {
    console.log("API ERROR:", err.message);
    return [];
  }
};