import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT || "587"),
    secure: process.env.SMTP_SECURE === "true",
    auth:
      process.env.SMTP_USER && process.env.SMTP_PASS
        ? {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          }
        : undefined,
  });

  if (process.env.SMTP_USER && process.env.SMTP_PASS) {
    try {
      await transporter.verify();
      console.log("SMTP connection verified successfully.");
    } catch (error) {
      console.error("SMTP verification failed:", error);
    }
  } else {
    console.log("SMTP credentials not configured. Emails will be logged only.");
  }

  const handleQuotation = async (
    req: express.Request,
    res: express.Response,
  ) => {
    const name = req.body.name || req.body.clientName;
    const email = req.body.email || req.body.clientEmail;
    const product = req.body.product || req.body.requestedProduct;
    const message = req.body.message || req.body.additionalDetails;

    if (!name || !email || !product) {
      return res.status(400).json({
        error: "Missing required fields",
        required: [
          "name/email/product or clientName/clientEmail/requestedProduct",
        ],
      });
    }

    const mailOptions = {
      from: `"Karya Makmur Prima Website" <${process.env.SMTP_USER || "no-reply@karyamakmurprima.co.id"}>`,
      to: "zakyshiddiqy@gmail.com",
      replyTo: email,
      subject: `New Quotation Request: ${product} from ${name}`,
      text: `
New Quotation Request Received:

Name/Company: ${name}
Email: ${email}
Product/Service: ${product}
Message: ${message || "No additional message"}

Timestamp: ${new Date().toLocaleString()}
      `,
      html: `
<div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #eee; padding: 20px; border-radius: 10px;">
  <h2 style="color: #0F172A; border-bottom: 2px solid #3B82F6; padding-bottom: 10px;">New Quotation Request</h2>
  <p style="margin: 20px 0;"><strong>Name/Company:</strong> ${name}</p>
  <p style="margin: 20px 0;"><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
  <p style="margin: 20px 0;"><strong>Product/Service:</strong> ${product}</p>
  <p style="margin: 20px 0;"><strong>Message:</strong><br/>${message || "No additional message"}</p>
  <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
  <p style="font-size: 12px; color: #64748B;">Sent from Karya Makmur Prima Website at ${new Date().toLocaleString()}</p>
</div>
      `,
    };

    try {
      if (process.env.SMTP_USER && process.env.SMTP_PASS) {
        const info = await transporter.sendMail(mailOptions);
        console.log(`Quotation email sent successfully: ${info.messageId}`);
      } else {
        console.log("--- SMTP NOT CONFIGURED ---");
        console.log("Email would have been sent with following details:");
        console.log(mailOptions);
      }

      return res.json({
        success: true,
        message: "Quotation request sent successfully",
      });
    } catch (error) {
      console.error("Error sending quotation email:", error);
      return res
        .status(500)
        .json({ error: "Failed to send quotation request" });
    }
  };

  app.post("/api/quotation", handleQuotation);
  app.post("/api/send-email", handleQuotation);

  app.post("/api/newsletter", async (req, res) => {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ error: "Email is required" });
    }

    const adminMailOptions = {
      from: `"Karya Makmur Prima Website" <${process.env.SMTP_USER || "no-reply@karyamakmurprima.co.id"}>`,
      to: "zakyshiddiqy@gmail.com",
      subject: `New Newsletter Subscriber: ${email}`,
      text: `A new user has subscribed to the newsletter: ${email}`,
    };

    const userMailOptions = {
      from: `"PT Karya Makmur Prima" <${process.env.SMTP_USER || "no-reply@karyamakmurprima.co.id"}>`,
      to: email,
      subject: "Welcome to PT Karya Makmur Prima - Company Profile Attached",
      text: `
Hello,

Thank you for subscribing to our newsletter.
Please find our Company Profile attached to this email.

Best regards,
PT Karya Makmur Prima Team
      `,
      html: `
<div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #eee; padding: 20px; border-radius: 10px;">
  <h2 style="color: #3B82F6;">Welcome to PT Karya Makmur Prima</h2>
  <p>Hello,</p>
  <p>Thank you for subscribing to our newsletter. We are excited to share our latest industrial solutions and news with you.</p>
  <p>As promised, you can download our Company Profile below:</p>
  <a href="https://example.com/company-profile.pdf" style="display: inline-block; background: #0F172A; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; font-weight: bold; margin: 20px 0;">Download Company Profile (PDF)</a>
  <p>Best regards,<br/><strong>PT Karya Makmur Prima Team</strong></p>
</div>
      `,
    };

    try {
      if (process.env.SMTP_USER && process.env.SMTP_PASS) {
        await transporter.sendMail(adminMailOptions);
        await transporter.sendMail(userMailOptions);
        console.log(`Newsletter subscription handled for ${email}`);
      } else {
        console.log("--- SMTP NOT CONFIGURED ---");
        console.log("Newsletter subscription would have sent emails:");
        console.log("To Admin:", adminMailOptions);
        console.log("To User:", userMailOptions);
      }
      return res.json({ success: true, message: "Subscribed successfully" });
    } catch (error) {
      console.error("Error handling newsletter subscription:", error);
      return res.status(500).json({ error: "Failed to process subscription" });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
