import nodemailer from "nodemailer";
import { EventEmitter } from "events";

export const emitter = new EventEmitter();

// MODE: DEV_LOG → يطبع بس
const MODE = process.env.MAIL_MODE || "DEV_LOG";

let transporter = null;

// ----------- Build Transporter (Prod Only) -----------
async function buildTransporter() {
  if (MODE === "DEV_LOG") return null;

  const { EMAIL_USER, EMAIL_PASS } = process.env;

  if (!EMAIL_USER || !EMAIL_PASS) {
    throw new Error("Missing email credentials");
  }

  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: EMAIL_USER,
      pass: EMAIL_PASS,
    },
  });
}

// ----------- Lazy Transporter Loader -----------
async function getTransporter() {
  if (MODE === "DEV_LOG") return null;

  if (!transporter) {
    transporter = await buildTransporter();
  }

  return transporter;
}

// ----------- SEND EMAIL MAIN FUNCTION -----------
export const sendEmail = async ({ to, subject, html }) => {
  if (!to || !subject) {
    throw new Error("sendEmail: Missing required fields");
  }

  // DEV MODE → Print only
  if (MODE === "DEV_LOG") {
    console.log("====== DEV EMAIL ======");
    console.log("To:", to);
    console.log("Subject:", subject);
    console.log("HTML:", html);
    console.log("=======================");
    return;
  }

  // PRODUCTION MODE → Send real email
  const trans = await getTransporter();

  const info = await trans.sendMail({
    from: process.env.EMAIL_USER,
    to,
    subject,
    html,
  });

  console.log("📨 Email sent:", info.messageId);
};

// ----------- EVENT LISTENER -----------
emitter.on("sendEmail", async (payload) => {
  try {
    await sendEmail(payload);
  } catch (error) {
    console.error("Email Error:", error.message);
  }
});
