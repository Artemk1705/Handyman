import {
  SESClient,
  SendEmailCommand,
  SendRawEmailCommand,
} from "@aws-sdk/client-ses";

const ses = new SESClient({
  region: process.env.AWS_REGION || "us-east-2",
});

const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);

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

function sanitizeFilename(name = "project-photo.jpg", idx = 1) {
  const cleaned = String(name)
    .replace(/[^a-zA-Z0-9._-]/g, "_")
    .slice(0, 80);
  return cleaned || `project-photo-${idx}.jpg`;
}

function wrapBase64(b64 = "") {
  return String(b64).replace(/(.{76})/g, "$1\r\n");
}

function encodeSubject(subject) {
  return `=?UTF-8?B?${Buffer.from(subject, "utf8").toString("base64")}?=`;
}

function buildRawMimeEmail({
  from,
  to,
  replyTo,
  subject,
  textBody,
  htmlBody,
  photos,
}) {
  const mixedBoundary = `----=_Mixed_${Date.now()}_${Math.random().toString(36).slice(2)}`;
  const altBoundary = `----=_Alt_${Date.now()}_${Math.random().toString(36).slice(2)}`;

  const lines = [
    `From: ${from}`,
    `To: ${to}`,
    ...(replyTo ? [`Reply-To: ${replyTo}`] : []),
    `Subject: ${encodeSubject(subject)}`,
    "MIME-Version: 1.0",
    `Content-Type: multipart/mixed; boundary="${mixedBoundary}"`,
    "",
    `--${mixedBoundary}`,
    `Content-Type: multipart/alternative; boundary="${altBoundary}"`,
    "",
    `--${altBoundary}`,
    'Content-Type: text/plain; charset="UTF-8"',
    "Content-Transfer-Encoding: base64",
    "",
    wrapBase64(Buffer.from(textBody, "utf8").toString("base64")),
    "",
    `--${altBoundary}`,
    'Content-Type: text/html; charset="UTF-8"',
    "Content-Transfer-Encoding: base64",
    "",
    wrapBase64(Buffer.from(htmlBody, "utf8").toString("base64")),
    "",
    `--${altBoundary}--`,
  ];

  photos.forEach((photo, idx) => {
    const filename = sanitizeFilename(photo.name, idx + 1);
    lines.push(
      "",
      `--${mixedBoundary}`,
      `Content-Type: ${photo.type}; name="${filename}"`,
      `Content-Disposition: attachment; filename="${filename}"`,
      "Content-Transfer-Encoding: base64",
      "",
      wrapBase64(photo.data)
    );
  });

  lines.push("", `--${mixedBoundary}--`, "");
  return Buffer.from(lines.join("\r\n"), "utf8");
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

    const validPhotos = Array.isArray(body.photos)
      ? body.photos
          .slice(0, 3)
          .filter(
            (p) =>
              p &&
              typeof p.data === "string" &&
              p.data.length > 0 &&
              p.data.length <= 2_200_000 &&
              ALLOWED_IMAGE_TYPES.has(String(p.type || "image/jpeg"))
          )
          .map((p, i) => ({
            name: sanitizeFilename(p.name, i + 1),
            type: String(p.type || "image/jpeg"),
            data: p.data.replace(/\s+/g, ""),
          }))
      : [];

    const toEmail = process.env.LEAD_TO_EMAIL;
    const fromEmail = process.env.LEAD_FROM_EMAIL || toEmail;

    if (!toEmail || !fromEmail) {
      console.error("Missing LEAD_TO_EMAIL or LEAD_FROM_EMAIL env variable");
      return jsonResponse(500, {
        error: "Email notification is not configured.",
      });
    }

    const subject = `New Free Estimate Lead: ${name} (${service || "Home Improvement"})${
      validPhotos.length ? ` [${validPhotos.length} Photo${validPhotos.length > 1 ? "s" : ""}]` : ""
    }`;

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
      `Attached Photos: ${validPhotos.length}`,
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
          <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Attached Photos</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${validPhotos.length ? `${validPhotos.length} photo(s) attached below` : "None"}</td></tr>
          <tr><td style="padding: 8px;"><strong>Source Page</strong></td><td style="padding: 8px;">${escapeHtml(pageUrl || "Website")}</td></tr>
        </table>
      </div>
    `;

    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (validPhotos.length > 0) {
      const rawMessage = buildRawMimeEmail({
        from: fromEmail,
        to: toEmail,
        replyTo: isEmailValid ? email : undefined,
        subject,
        textBody,
        htmlBody,
        photos: validPhotos,
      });

      await ses.send(
        new SendRawEmailCommand({
          Source: fromEmail,
          Destinations: [toEmail],
          RawMessage: { Data: rawMessage },
        })
      );
    } else {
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
    }

    return jsonResponse(200, { ok: true });
  } catch (error) {
    console.error("Failed to process estimate request:", error);
    return jsonResponse(500, {
      error: "Failed to submit estimate request. Please call us directly.",
    });
  }
};
