const axios = require("axios");

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJuaTY2OTdAc3JtaXN0LmVkdS5pbiIsImV4cCI6MTc3NzcwMTI2MiwiaWF0IjoxNzc3NzAwMzYyLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiYjdmYmU0MjQtNWJhYy00NjU2LWFmZDQtMTQwOWYyMGNkNTdiIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoibmFkaWEgaW1yYW4iLCJzdWIiOiI1OGFjZGNiOC1jNjJlLTQ2M2YtYTg3ZS1jNDkyN2MwMDdhOGEifSwiZW1haWwiOiJuaTY2OTdAc3JtaXN0LmVkdS5pbiIsIm5hbWUiOiJuYWRpYSBpbXJhbiIsInJvbGxObyI6InJhMjMxMTAwMzAxMTUzMyIsImFjY2Vzc0NvZGUiOiJRa2JweEgiLCJjbGllbnRJRCI6IjU4YWNkY2I4LWM2MmUtNDYzZi1hODdlLWM0OTI3YzAwN2E4YSIsImNsaWVudFNlY3JldCI6IllLSFF2Tk1DWFJacFZrc2oifQ.wT3qcS6jRjauKKTf4XWyn_fQHvFbQRcmbbv1oBVRe98";

const test = async () => {
  try {
    const res = await axios.get(
      "http://20.207.122.201/evaluation-service/notifications",
      {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      }
    );

    console.log(res.data);
  } catch (err) {
    console.error(err.response?.data || err.message);
  }
};

test();