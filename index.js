const express = require("express");
const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
  res.json({
    is_success: true,
    official_email: "shubhjeet1493.be23@chitkarauniversity.edu.in"
  });
});
app.post("/bfhl", (req, res) => {
  const body = req.body;
  const keys = Object.keys(body);

  if (keys.length !== 1) {
    return res.status(400).json({
      is_success: false,
      error: "Only one key allowed"
    });
  }

  const key = keys[0];
  let data;

  if (key === "fibonacci") {
    const n = body[key];
    let fib = [0, 1];
    for (let i = 2; i < n; i++) {
      fib.push(fib[i - 1] + fib[i - 2]);
    }
    data = fib.slice(0, n);
  } else {
    return res.status(400).json({
      is_success: false,
      error: "Invalid key"
    });
  }

  res.json({
    is_success: true,
    official_email: "shubhjeet1493.be23@chitkarauniversity.edu.in",
    data
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
