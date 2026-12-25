import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import {
  checkRateLimit,
  escapeHtml,
  stripCrlf,
  validateContactPayload,
} from "@/lib/contact-validation";

export const runtime = "nodejs";

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const validation = validateContactPayload(body);
  if (!validation.ok) {
    return NextResponse.json(
      {
        success: false,
        error: validation.error,
        fieldErrors: validation.fieldErrors,
      },
      { status: 400 }
    );
  }

  if (validation.honeypot) {
    // Pretend success for bots that filled the hidden field
    return NextResponse.json({ success: true });
  }

  const ip = getClientIp(req);
  if (!checkRateLimit(ip).allowed) {
    return NextResponse.json(
      {
        success: false,
        error: "Too many messages sent. Please wait a few minutes.",
      },
      { status: 429 }
    );
  }

  const senderEmail = process.env.SENDER_EMAIL;
  const appPassword = process.env.APP_PASSWORD;
  const destinationEmail = process.env.MY_EMAIL;

  if (!senderEmail || !appPassword || !destinationEmail) {
    console.error("Contact API misconfigured: missing SMTP env vars.");
    return NextResponse.json(
      {
        success: false,
        error: "Contact relay is temporarily unavailable.",
      },
      { status: 503 }
    );
  }

  const safeName = stripCrlf(validation.data.name);
  const safeEmail = stripCrlf(validation.data.email);
  const rawMessage = validation.data.message;

  const escapedName = escapeHtml(safeName);
  const escapedEmail = escapeHtml(safeEmail);
  const escapedMessageHtml = escapeHtml(rawMessage).replace(/\r?\n/g, "<br />");

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: senderEmail,
        pass: appPassword,
      },
    });

    await transporter.sendMail({
      from: senderEmail,
      replyTo: safeEmail,
      to: destinationEmail,
      subject: `[ABDULLAH_OS] New Message From ${safeName}`,
      text: `Name: ${safeName}\nEmail: ${safeEmail}\n\nMessage:\n${rawMessage}`,
      html: `<!DOCTYPE html>
<html lang="en">
  <body style="font-family: 'Segoe UI', Arial, sans-serif; background:#0a0f14; color:#e6edf3; padding:24px; margin:0;">
    <div style="max-width:600px; margin:0 auto; background:#151b23; border:2px solid #26d98c;">
      <div style="background:#0c5f8a; color:#ffffff; padding:12px 20px; font-weight:700; letter-spacing:0.05em;">
        ABDULLAH_OS // INCOMING MAIL
      </div>
      <div style="padding:20px;">
        <p style="margin:0 0 8px;"><strong>Name:</strong> ${escapedName}</p>
        <p style="margin:0 0 16px;"><strong>Email:</strong> ${escapedEmail}</p>
        <div style="background:#0b0f14; border:1px solid #3a485c; padding:14px; line-height:1.55;">
          ${escapedMessageHtml}
        </div>
        <p style="margin:16px 0 0; font-size:12px; color:#8b9bb0;">
          Sent via portfolio SENDMAIL.SH relay.
        </p>
      </div>
    </div>
  </body>
</html>`,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact API send failure:", err);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to send message. Please try again later.",
      },
      { status: 500 }
    );
  }
}
