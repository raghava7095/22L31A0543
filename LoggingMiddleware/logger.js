const axios = require("axios");
require("dotenv").config();

const LOG_API = "http://20.244.56.144/evaluation-service/logs";
const ACCESS_TOKEN = process.env.ACCESS_TOKEN; // from auth API
async function Log(stack, level, pkg, message) {
  try {
    const res = await axios.post(
      LOG_API,
      { stack, level, package: pkg, message },
      {
        headers: { Authorization: `Bearer ${ACCESS_TOKEN}` },
      }
    );
    console.log("Log created:", res.data);
  } catch (err) {
    console.error("Logging failed:", err.message);
  }
}

module.exports = { Log };
