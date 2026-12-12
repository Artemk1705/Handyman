import { SESClient, SendEmailCommand } from "@aws-sdk/client-ses";

const ses = new SESClient({
  region: process.env.AWS_REGION || "us-east-2",
});

function jsonResponse(statusCode, payload) {
  const headers = {
    "Content-Type": "application/json",
  };

  // Set CORS_ORIGIN only if Function URL CORS is NOT configured in AWS Console
  if (process.env.CORS_ORIGIN) {
    headers["Access-Control-Allow-Origin"] = process.env.CORS_ORIGIN;
    headers["Access-Control-Allow-Methods"] = "POST,OPTIONS";
    headers["Access-Control-Allow-Headers"] = "Content-Type";
  }

  return {
    statusCode,
    headers,
    body: JSON.stringify(payload),
  };
}

function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export const handler = async (event) => {
  const method =
    event?.requestContext?.http?.method || event?.httpMethod || "POST";

  if (method === "OPTIONS") {
    return jsonResponse(200, { ok: true });
  }

  if (method !== "POST") {
    return jsonResponse(405, { error: "Method not allowed" });
  }

  try {
    const rawBody = event?.isBase64Encoded
      ? Buffer.from(event.body || "", "base64").toString("utf8")
      : event?.body || "{}";

    const body = typeof rawBody === "string" ? JSON.parse(rawBody) : rawBody;

    const name = String(body.name || "").trim();
    const phone = String(body.phone || "").trim();
    const email = String(body.email || "").trim();
    const city = String(body.city || "").trim();
    const service = String(body.service || "").trim();
    const preferredDate = String(body.preferredDate || "").trim();
    const preferredTime = String(body.preferredTime || "").trim();
    const details = String(body.details || "").trim();
    const pageUrl = String(body.pageUrl || "").trim();
    const honeypot = String(body.website || "").trim();

    // Silently ignore spam bots that fill the hidden honeypot field
    if (honeypot) {
      return jsonResponse(200, { ok: true });
    }

    const phoneDigits = phone.replace(/\D/g, "");
    if (!name || phoneDigits.length < 7) {
      return jsonResponse(400, {
        error: "Please provide your name and a valid phone number.",
      });
    }

    const toEmail = process.env.LEAD_TO_EMAIL;
    const fromEmail = process.env.LEAD_FROM_EMAIL || toEmail;

    if (!toEmail || !fromEmail) {
      console.error("Missing LEAD_TO_EMAIL or LEAD_FROM_EMAIL env variable");
      return jsonResponse(500, {
        error: "Email notification is not configured.",
      });
    }

    const subject = `New Free Estimate Lead: ${name} (${service || "Home Improvement"})`;

    const textBody = [
      "New Estimate Request — Hritsev Remodel",
      "----------------------------------------",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email || "Not provided"}`,
      `City / Area: ${city || "Not provided"}`,
      `Service: ${service || "Not specified"}`,
      `Preferred Date: ${preferredDate || "Flexible / Not specified"}`,
      `Preferred Time: ${preferredTime || "Flexible / Anytime"}`,
      `Details: ${details || "None"}`,
      `Page: ${pageUrl || "Website"}`,
      `Submitted (UTC): ${new Date().toISOString()}`,
    ].join("\n");

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; color: #112e4d;">
        <h2 style="margin-bottom: 12px;">New Free Estimate Request</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Name</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${escapeHtml(name)}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Phone</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;"><a href="tel:${escapeHtml(phoneDigits)}">${escapeHtml(phone)}</a></td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Email</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${escapeHtml(email || "Not provided")}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>City / Area</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${escapeHtml(city || "Not provided")}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Service</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${escapeHtml(service || "Not specified")}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Preferred Date</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${escapeHtml(preferredDate || "Flexible / Not specified")}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Preferred Time</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${escapeHtml(preferredTime || "Flexible / Anytime")}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Details</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${escapeHtml(details || "None")}</td></tr>
          <tr><td style="padding: 8px;"><strong>Source Page</strong></td><td style="padding: 8px;">${escapeHtml(pageUrl || "Website")}</td></tr>
        </table>
      </div>
    `;

    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    await ses.send(
      new SendEmailCommand({
        Source: fromEmail,
        Destination: { ToAddresses: [toEmail] },
        ReplyToAddresses: isEmailValid ? [email] : undefined,
        Message: {
          Subject: { Data: subject, Charset: "UTF-8" },
          Body: {
            Text: { Data: textBody, Charset: "UTF-8" },
            Html: { Data: htmlBody, Charset: "UTF-8" },
          },
        },
      })
    );

    return jsonResponse(200, { ok: true });
  } catch (error) {
    console.error("Failed to process estimate request:", error);
    return jsonResponse(500, {
      error: "Failed to submit estimate request. Please call us directly.",
    });
  }
};
