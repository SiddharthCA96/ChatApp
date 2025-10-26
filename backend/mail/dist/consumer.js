//consumer for rabbitmq q
import amqp from "amqplib";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();
export const startSendOTPConsumer = async () => {
    try {
        const connection = await amqp.connect({
            protocol: "amqp",
            hostname: process.env.RABBITMQ_HOST,
            port: 5672,
            username: process.env.RABBITMQ_USERNAME,
            password: process.env.RABBITMQ_PASSWORD,
        });
        const channel = await connection.createChannel();
        const queueName = "send-otp";
        await channel.assertQueue(queueName, { durable: true });
        console.log("Mail service consumer started successfully,listenong for otp emails");
        channel.consume(queueName, async (mssg) => {
            if (mssg) {
                try {
                    const { to, subject, body } = JSON.parse(mssg.content.toString());
                    const transporter = nodemailer.createTransport({
                        host: "smtp.gamil.com",
                        port: 465,
                        auth: {
                            user: process.env.USER,
                            pass: process.env.PASSWORD
                        }
                    });
                    await transporter.sendMail({
                        from: "Chat App",
                        to,
                        subject,
                        text: body,
                    });
                    console.log(`OTP mail send successfully to ${to}`);
                    //ack kro mssg (mail send ho gya btao rabbitmq ko)
                    channel.ack(mssg);
                }
                catch (error) {
                    console.log("Failed to send OTP", error);
                }
            }
        });
    }
    catch (error) {
        console.log("failed to Start RabbitMQ consumer", error);
    }
};
//# sourceMappingURL=consumer.js.map