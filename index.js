const express = require("express");
const server = express();

// Set custom header on response object
const setCustomHeader = (res, headerName, headerValue) => {
  // 1. Set the header using the response object's set method
  res.set(headerName, headerValue);

  // 2. Log the success message in the exact format required
  console.log(`${headerName} with value ${headerValue} has been set successfully!`);
};

// Route that uses the setCustomHeader function
server.get("/", (req, res) => {
  setCustomHeader(res, "Content-Type", "application/json");
  res.send(`get method called!`);
});


module.exports = { setCustomHeader, server };