const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MOCK OR PROXY DATA (IMPORTANT)
app.get("/notifications", (req, res) => {
  try {
    const data = {
      notifications: [
        {
          ID: "1",
          Type: "Placement",
          Message: "Test Company hiring",
          Timestamp: "2026-05-02 10:00:00",
        },
      ],
    };

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Server crashed" });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});