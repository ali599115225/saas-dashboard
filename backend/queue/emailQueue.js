import Queue from "bull";
import { sendEmail } from "../utils/sendEmail.js";

export const emailQueue = new Queue("emailQueue", {
  redis: { host: "127.0.0.1", port: 6379 },
});

emailQueue.process(async (job) => {
  await sendEmail(job.data);
});
