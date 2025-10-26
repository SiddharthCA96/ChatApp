import express from "express";
import dotenv from "dotenv";
dotenv.config();
import connectDb from "./config/db.js";
import { createClient } from "redis";
import userRouter from "./routes/user.js";
import { createChannel } from "./config/rabbitmq.js";
connectDb();
createChannel();
export const redisClient = createClient({
    url: process.env.REDIS_URL,
});
redisClient.connect()
    .then(() => console.log("✅ Connected to Redis"))
    .catch((error) => console.error("❌ Redis connection error:", error));
const app = express();
//router 
app.use("api/v1", userRouter);
let port = process.env.PORT;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
//# sourceMappingURL=index.js.map