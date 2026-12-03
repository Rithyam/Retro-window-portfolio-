import "dotenv/config";
import express from "express";
import nodemailer from "nodemailer";
import path from "path";
import { fileURLToPath } from "url";
import { buildPortfolioReply } from "./src/data/portfolioContext.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = Number(process.env.API_PORT || 3001);

app.use(express.json());

app.post("/api/send-mail", async (req, res) => {
  const { senderName, senderEmail, subject, message } = req.body || {};

  if (!senderEmail || !subject || !message) {
    return res.status(400).json({
      ok: false,
      error: "Please fill in your email, subject, and message.",
    });
  }

  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const toEmail = process.env.CONTACT_TO_EMAIL || "ridamp123@gmail.com";

  if (!smtpUser || !smtpPass || smtpPass === "your-16-char-app-password") {
    return res.status(503).json({
      ok: false,
      error:
        "SMTP credentials are not configured on the server yet. Set SMTP_USER and SMTP_PASS (Gmail App Password) in .env and restart the API server.",
    });
  }

  try {
    const port = Number(process.env.SMTP_PORT || 465);
    const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465;

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port,
      secure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const info = await transporter.sendMail({
      from: `"Portfolio Contact (${senderName || senderEmail})" <${smtpUser}>`,
      to: toEmail,
      replyTo: senderEmail,
      subject: `[Portfolio] ${subject}`,
      text: `From: ${senderName || "Visitor"} <${senderEmail}>\n\n${message}`,
      html: `<p><strong>From:</strong> ${senderName || "Visitor"} &lt;${senderEmail}&gt;</p><p><strong>Subject:</strong> ${subject}</p><hr/><p>${String(message).replace(/\n/g, "<br/>")}</p>`,
    });

    return res.json({ ok: true, messageId: info.messageId });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      error: `Failed to send email: ${err.message}`,
    });
  }
});

app.post("/api/chat", (req, res) => {
  const { message } = req.body || {};
  const reply = buildPortfolioReply(message || "");
  return res.json({ reply });
});

// Serve built static assets when running standalone
app.use(express.static(path.join(__dirname, "dist")));

app.listen(PORT, () => {
  console.log(`Portfolio API & SMTP server listening on http://localhost:${PORT}`);
});
