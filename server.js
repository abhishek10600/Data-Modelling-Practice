import express from "express";

const app = express();

const port = 4000;

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Hello World",
  });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
