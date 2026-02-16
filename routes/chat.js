// import express from "express";
// import { handleChat } from "../controllers/chatController.js";

// const router = express.Router();

// // This logs if the POST route is being hit
// router.post(
//   "/",
//   (req, res, next) => {
//     console.log("POST request received at /chat");
//     next(); // Move to the next handler (handleChat)
//   },
//   handleChat
// );

// export default router;

import express from "express";
import { handleChat } from "../controllers/chatController.js";
import { asyncHandler } from "../middlewares/asyncHandler.js";

const router = express.Router();

// Optional logger middleware
router.post(
  "/",
  (req, res, next) => {
    console.log("POST request received at /chat");
    next();
  },
  asyncHandler(handleChat),
);

export default router;
