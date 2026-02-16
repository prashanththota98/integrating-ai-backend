import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import chat from "./routes/chat.js"; // Correct import

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

app.use("/chat", chat);

app.get("/", (req, res) => {
  res.send("server is running");
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: "Internal Server Error",
  });
});

const PORT = process.env.PORT || 5100;
app.listen(PORT, () => {
  console.log(`server running on ${PORT}`);
});
