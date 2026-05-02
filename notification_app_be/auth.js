const axios = require("axios");

const auth = async () => {
  try {
    const res = await axios.post(
      "http://20.207.122.201/evaluation-service/auth",
      {
        email: "ni6697@srmist.edu.in",
        name: "Nadia Imran",
        rollNo: "RA2311003011533",
        accessCode: "QkbpxH",
        clientID: "58acdcb8-c62e-463f-a87e-c4927c007a8a",
        clientSecret: "YKHQvNMCXRZpVksj",
      }
    );

    console.log(res.data.access_token);
  } catch (err) {
    console.error(err.response?.data || err.message);
  }
};

auth();