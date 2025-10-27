import express from "express";
import dotenv from "dotenv";
import { startSendOTPConsumer } from "./consumer.js";
dotenv.config();
startSendOTPConsumer();
const app = express();
let port = process.env.PORT;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
//# sourceMappingURL=index.js.map