import amqp from 'amqplib';

let channel: amqp.Channel | null = null;

// Create and export channel
export async function createChannel() {
  try {
    const connection = await amqp.connect({
      protocol: "amqp",
      hostname: process.env.RABBITMQ_HOST,
      port: 5672,
      username: process.env.RABBITMQ_USERNAME,
      password: process.env.RABBITMQ_PASSWORD,
    });

    channel = await connection.createChannel();
    console.log("✅ RabbitMQ Channel created");

    // Handle connection close
    connection.on("close", () => {
      console.warn("⚠️ RabbitMQ connection closed");
      channel = null;
    });

    return channel;
  } catch (error) {
    console.error("❌ Error creating channel:", error);
    throw error;
  }
}

// Publish message to queue
export const publishToQueue = async (queueName: string, message: any) => {
  if (!channel) {
    console.error("❌ RabbitMQ channel is not initialized. Call createChannel() first.");
    return;
  }

  try {
    await channel.assertQueue(queueName, { durable: true });
    channel.sendToQueue(queueName, Buffer.from(JSON.stringify(message)), {
      persistent: true, // ensures message isn't lost if RabbitMQ restarts
    });
    console.log(`📤 Sent message to queue "${queueName}"`, message);
  } catch (error) {
    console.error("❌ Error publishing message:", error);
  }
};
