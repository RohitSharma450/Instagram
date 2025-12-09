require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { app, server } = require("./socket/socket");
const port = process.env.PORT;
const cookieParser = require("cookie-parser");

const Main = require("./db/Mongo_DB");
const userRoutes = require("./routes/user.route");
const postRoutes = require("./routes/post.route");
const msgRoutes = require("./routes/msg.route");

const corsOptions = {
  origin: process.env.FRONTEND_URL,
  credentials: true,
};
app.use(express.json());
app.use(cors(corsOptions));
app.use(cookieParser());

Main();

app.use("/api/user", userRoutes);
app.use("/api/post", postRoutes);
app.use("/api/msg", msgRoutes);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

server.listen(port, () => {
  console.log(`✅ Port is listening at http://localhost:${port}`);
});
