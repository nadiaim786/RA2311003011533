const axios = require("axios");

const register = async () => {
  try {
    const res = await axios.post(
      "http://20.207.122.201/evaluation-service/register",
      {
        email: "ni6697@srmist.edu.in",
        name: "Nadia Imran",
        mobileNo: "9840154443",
        githubUsername: "nadiaim786",
        rollNo: "RA2311003011533",
        accessCode: "QkbpxH",
      }
    );

    console.log(res.data);
  } catch (err) {
    console.error(err.response?.data || err.message);
  }
};

register();