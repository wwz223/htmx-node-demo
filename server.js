const express = require("express");
const app = express();
const path = require("path");

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// 静态文件
app.use(express.static(path.join(__dirname, "public")));

// 首页
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public/index.html"));
});

// htmx 请求示例
app.post("/clicked", (req, res) => {
  res.send(
    `<div style="padding:10px; background:#def">你刚刚点击了按钮！</div>`
  );
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
