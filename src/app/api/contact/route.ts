import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { buildWhatsAppLink, siteConfig } from "@/lib/site-config";

// In-memory rate limiting map: IP -> array of timestamps
const rateLimitMap = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 5;

interface EnquiryPayload {
  name: string;
  email?: string;
  phone?: string;
  organization?: string;
  role?: string;
  formType: "general" | "business-support" | "partnership" | "institutional";
  businessStage?: string;
  industry?: string;
  location?: string;
  supportNeeded?: string;
  message?: string;
  _gotcha?: string; // honeypot
}

function cleanString(str: unknown, maxLen = 1000): string {
  if (typeof str !== "string") return "";
  return str.trim().slice(0, maxLen);
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function sendResendEmail(params: {
  apiKey: string;
  from: string;
  to: string;
  replyTo?: string;
  subject: string;
  html: string;
}): Promise<boolean> {
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${params.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: params.from,
        to: [params.to],
        ...(params.replyTo ? { reply_to: params.replyTo } : {}),
        subject: params.subject,
        html: params.html,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  try {
    // 1. Rate Limiting Check
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "127.0.0.1";

    const now = Date.now();
    const timestamps = (rateLimitMap.get(ip) || []).filter(
      (ts) => now - ts < RATE_LIMIT_WINDOW_MS
    );

    if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
      return NextResponse.json(
        {
          error: "Too many requests. Please wait a moment or reach out directly on WhatsApp.",
        },
        { status: 429 }
      );
    }

    timestamps.push(now);
    rateLimitMap.set(ip, timestamps);

    // 2. Parse & Validate Payload
    const body = (await req.json()) as EnquiryPayload;

    // Honeypot trap check
    if (body._gotcha && body._gotcha.trim().length > 0) {
      // Return fake success for bot
      return NextResponse.json({ success: true, fake: true });
    }

    const name = cleanString(body.name, 120);
    const email = cleanString(body.email, 120);
    const phone = cleanString(body.phone, 50);
    const organization = cleanString(body.organization, 150);
    const role = cleanString(body.role, 100);
    const formType = (["general", "business-support", "partnership", "institutional"].includes(body.formType)
      ? body.formType
      : "general") as EnquiryPayload["formType"];
    const businessStage = cleanString(body.businessStage, 100);
    const industry = cleanString(body.industry, 100);
    const location = cleanString(body.location, 100);
    const supportNeeded = cleanString(body.supportNeeded, 200);
    const message = cleanString(body.message, 2000);

    if (!name) {
      return NextResponse.json({ error: "Your name is required." }, { status: 400 });
    }

    if (!phone && !email) {
      return NextResponse.json(
        { error: "Please provide either a WhatsApp phone number or an email." },
        { status: 400 }
      );
    }

    // 3. Persist Enquiry locally when filesystem is writable (non-fatal on read-only serverless hosts)
    const recordId = `kia-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    try {
      const dataDir = path.join(process.cwd(), "data");
      const filePath = path.join(dataDir, "enquiries.json");
      await fs.mkdir(dataDir, { recursive: true });

      let existing: Record<string, unknown>[] = [];
      try {
        const fileData = await fs.readFile(filePath, "utf8");
        existing = JSON.parse(fileData);
      } catch {
        existing = [];
      }

      const newRecord = {
        id: recordId,
        createdAt: new Date().toISOString(),
        name,
        email,
        phone,
        organization,
        role,
        formType,
        businessStage,
        industry,
        location,
        supportNeeded,
        message,
        ip: ip.slice(0, 15),
      };

      existing.unshift(newRecord);
      await fs.writeFile(filePath, JSON.stringify(existing.slice(0, 500), null, 2), "utf8");
    } catch {
      // Read-only serverless environment (e.g. Vercel): continue cleanly to WhatsApp handoff
    }

    // 4. Send Live Email Notification via Resend (when RESEND_API_KEY is configured)
    let emailDelivered = false;
    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    if (resendApiKey) {
      const fromAddress =
        process.env.RESEND_FROM_EMAIL?.trim() ||
        `KIA Advisory Desk <no-reply@kiastartupconsult.com>`;
      const toAddress = process.env.CONTACT_TO_EMAIL?.trim() || siteConfig.email;

      const rows = [
        ["Reference ID", recordId],
        ["Name", name],
        ["Email", email || "Not provided"],
        ["Phone / WhatsApp", phone || "Not provided"],
        ["Organization", organization || "Not provided"],
        ["Enquiry Type", supportNeeded || formType],
        ["Location", location || "Not provided"],
        ["Message", message || "No message provided"],
      ]
        .map(
          ([label, val]) =>
            `<tr><td style="padding:8px 12px;border-bottom:1px solid #e5e5e0;font-weight:600;color:#111;width:160px;vertical-align:top;">${escapeHtml(
              label
            )}</td><td style="padding:8px 12px;border-bottom:1px solid #e5e5e0;color:#333;white-space:pre-line;">${escapeHtml(
              val
            )}</td></tr>`
        )
        .join("");

      const adminHtml = `
        <div style="font-family:Inter,Arial,sans-serif;max-width:620px;margin:0 auto;color:#111;">
          <div style="background:#08090c;padding:20px 24px;border-bottom:3px solid #c9a227;">
            <p style="margin:0;color:#ffd700;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;font-weight:700;">KIA–Start Up Consult Ltd</p>
            <h2 style="margin:6px 0 0;color:#fff;font-size:18px;">New Website Advisory Enquiry</h2>
          </div>
          <div style="padding:20px 24px;background:#ffffff;border:1px solid #e5e5e0;border-top:none;">
            <table style="width:100%;border-collapse:collapse;font-size:14px;">${rows}</table>
          </div>
        </div>
      `;

      emailDelivered = await sendResendEmail({
        apiKey: resendApiKey,
        from: fromAddress,
        to: toAddress,
        replyTo: email || undefined,
        subject: `[KIA Website] ${supportNeeded || "New Enquiry"} — ${name}`,
        html: adminHtml,
      });

      // Auto-confirmation receipt to the client if they supplied an email
      if (emailDelivered && email) {
        const clientHtml = `
          <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:0 auto;color:#111;">
            <div style="background:#08090c;padding:20px 24px;border-bottom:3px solid #c9a227;">
              <p style="margin:0;color:#ffd700;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;font-weight:700;">KIA–Start Up Consult Ltd</p>
              <h2 style="margin:6px 0 0;color:#fff;font-size:18px;">We have received your enquiry</h2>
            </div>
            <div style="padding:24px;background:#ffffff;border:1px solid #e5e5e0;border-top:none;font-size:14px;line-height:1.65;color:#222;">
              <p>Hello ${escapeHtml(name)},</p>
              <p>Thank you for writing to <strong>${escapeHtml(
                siteConfig.legalName
              )}</strong>. Your note (Reference: <code>${escapeHtml(
          recordId
        )}</code>) has reached our advisory desk in Ghana.</p>
              <p>We review every enquiry personally and typically reply within one business day (Monday to Friday, 8:00 AM – 5:00 PM GMT). If your matter is time-sensitive, you can reach us directly on WhatsApp at <strong>${escapeHtml(
                siteConfig.phone
              )}</strong>.</p>
              <p style="margin-top:24px;color:#555;font-size:12px;">Warm regards,<br/><strong>Isaac Agya Koomson &amp; The KIA Advisory Team</strong><br/>${escapeHtml(
                siteConfig.address
              )} &middot; ${escapeHtml(siteConfig.url)}</p>
            </div>
          </div>
        `;

        await sendResendEmail({
          apiKey: resendApiKey,
          from: fromAddress,
          to: email,
          replyTo: toAddress,
          subject: `We received your enquiry — ${siteConfig.legalName}`,
          html: clientHtml,
        });
      }
    }

    // 5. Construct Contextual WhatsApp Message for Instant Client Transition
    let waSummary = `Hello Isaac & KIA Team, my name is ${name}.`;
    if (organization) waSummary += ` Business/Org: ${organization}.`;
    if (supportNeeded) waSummary += ` Topic: ${supportNeeded}.`;
    if (email) waSummary += ` Email: ${email}.`;
    if (message) waSummary += ` Note: ${message}`;

    const waLink = buildWhatsAppLink(waSummary, siteConfig.whatsappNumber);

    return NextResponse.json({
      success: true,
      id: recordId,
      emailDelivered,
      message: emailDelivered
        ? "Thank you. Your enquiry has been emailed to our desk — and you can also continue on WhatsApp."
        : "Thank you. Your note is ready to send on WhatsApp.",
      whatsappUrl: waLink,
    });
  } catch (err) {
    console.error("Error handling contact submission:", err);
    return NextResponse.json(
      { error: "An unexpected error occurred. Please reach out to KIA on WhatsApp directly." },
      { status: 500 }
    );
  }
}
