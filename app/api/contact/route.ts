import { NextResponse } from "next/server";
import { Resend } from "resend";

const NOTIFICATION_TO = "info@mentislogic.com";
const FROM_ADDRESS = "Mentis Logic Consulting <info@mentislogic.com>";
const DISCOVERY_CALL_URL = "https://calendly.com/fernando-mentislogic/30min";

type ContactPayload = {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  company?: string;
  jobTitle?: string;
  challenge?: string;
  businessType?: string;
  hearAboutUs?: string;
  hearAboutUsOther?: string;
  consentEmail?: boolean;
  consentSMS?: boolean;
  consentPromo?: boolean;
  consentTerms?: boolean;
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function displayValue(value: unknown): string {
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (value === undefined || value === null || value === "") return "—";
  return String(value);
}

function notificationHtml(data: ContactPayload): string {
  const fields: Array<[string, unknown]> = [
    ["First Name", data.firstName],
    ["Last Name", data.lastName],
    ["Email", data.email],
    ["Phone", data.phone],
    ["Company", data.company],
    ["Job Title", data.jobTitle],
    ["Business Type", data.businessType],
    ["Operational Challenge", data.challenge],
    ["How They Heard About Us", data.hearAboutUs],
    ["How They Heard (Other)", data.hearAboutUsOther],
    ["Consent — Email", data.consentEmail],
    ["Consent — SMS", data.consentSMS],
    ["Consent — Promotional", data.consentPromo],
    ["Accepted Terms", data.consentTerms],
  ];

  const rows = fields
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:10px 16px;border-bottom:1px solid #eee;font-weight:600;color:#111;white-space:nowrap;vertical-align:top;width:40%;">${escapeHtml(
            label,
          )}</td>
          <td style="padding:10px 16px;border-bottom:1px solid #eee;color:#333;vertical-align:top;white-space:pre-wrap;">${escapeHtml(
            displayValue(value),
          )}</td>
        </tr>`,
    )
    .join("");

  return `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:0 auto;color:#111;">
      <h2 style="margin:0 0 16px;font-size:20px;">New Lead Submission</h2>
      <table style="width:100%;border-collapse:collapse;border:1px solid #eee;font-size:14px;">
        <tbody>${rows}</tbody>
      </table>
    </div>`;
}

function autoReplyText(firstName: string): string {
  return `${firstName},

Most people who reach out to a consulting firm are not looking for advice.

They are looking for someone who already understands the problem — and knows exactly what to do about it.

You are in the right place.

At Mentis Logic, we do not start with a pitch. We start with a conversation. One focused, no-pressure discussion to understand where you are, where you want to go, and whether we are the right fit to get you there.

That conversation starts with a Discovery Call.

Book Your Discovery Call → ${DISCOVERY_CALL_URL}

30 minutes. No deck. No obligation. Just a direct conversation with someone who has been in the room you are trying to get to.

If you have questions before booking, simply reply to this email. I read every response personally.

You will hear from me within one business day.

Your move.

Fernando Enriquez
Founder & Chief Strategist
Mentis Logic Consulting
fernando@mentislogic.com
mentislogic.com`;
}

function autoReplyHtml(firstName: string): string {
  const p =
    "margin:0 0 16px;font-size:16px;line-height:1.6;color:#1a1a1a;font-family:Arial,Helvetica,sans-serif;";
  return `
    <div style="max-width:560px;margin:0 auto;padding:8px;">
      <p style="${p}">${escapeHtml(firstName)},</p>
      <p style="${p}">Most people who reach out to a consulting firm are not looking for advice.</p>
      <p style="${p}">They are looking for someone who already understands the problem — and knows exactly what to do about it.</p>
      <p style="${p}">You are in the right place.</p>
      <p style="${p}">At Mentis Logic, we do not start with a pitch. We start with a conversation. One focused, no-pressure discussion to understand where you are, where you want to go, and whether we are the right fit to get you there.</p>
      <p style="${p}">That conversation starts with a Discovery Call.</p>
      <p style="margin:24px 0;">
        <a href="${DISCOVERY_CALL_URL}" style="display:inline-block;background:#0d9488;color:#fff;text-decoration:none;font-family:Arial,Helvetica,sans-serif;font-size:16px;font-weight:600;padding:14px 28px;border-radius:6px;">Book Your Discovery Call →</a>
      </p>
      <p style="${p}">30 minutes. No deck. No obligation. Just a direct conversation with someone who has been in the room you are trying to get to.</p>
      <p style="${p}">If you have questions before booking, simply reply to this email. I read every response personally.</p>
      <p style="${p}">You will hear from me within one business day.</p>
      <p style="${p}">Your move.</p>
      <p style="${p}">
        Fernando Enriquez<br/>
        Founder &amp; Chief Strategist<br/>
        Mentis Logic Consulting<br/>
        <a href="mailto:fernando@mentislogic.com" style="color:#0d9488;">fernando@mentislogic.com</a><br/>
        <a href="https://mentislogic.com" style="color:#0d9488;">mentislogic.com</a>
      </p>
    </div>`;
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;

  let data: ContactPayload;
  try {
    data = await request.json();
  } catch {
    console.log("[contact] failed to parse request body as JSON");
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 },
    );
  }

  console.log("[contact] incoming body:", data);
  console.log(
    "[contact] RESEND_API_KEY:",
    apiKey ? `${apiKey.slice(0, 4)}… (masked)` : "(missing)",
  );

  if (!apiKey) {
    return NextResponse.json(
      { error: "Email service is not configured." },
      { status: 500 },
    );
  }

  const firstName = (data.firstName ?? "").trim();
  const lastName = (data.lastName ?? "").trim();
  const email = (data.email ?? "").trim();
  const company = (data.company ?? "").trim();

  if (!firstName || !email) {
    return NextResponse.json(
      { error: "First name and email are required." },
      { status: 400 },
    );
  }

  const resend = new Resend(apiKey);

  const notificationSubject = `New Lead — ${firstName} ${lastName} from ${
    company || "Unknown Company"
  }`;

  try {
    const notification = await resend.emails.send({
      from: FROM_ADDRESS,
      to: NOTIFICATION_TO,
      replyTo: email,
      subject: notificationSubject,
      html: notificationHtml(data),
    });

    if (notification.error) {
      console.error("[contact] notification email error:", notification.error);
      return NextResponse.json(
        { error: "Failed to send notification email." },
        { status: 502 },
      );
    }

    const autoReply = await resend.emails.send({
      from: FROM_ADDRESS,
      to: email,
      subject: "You just made the right call — here is what happens next",
      text: autoReplyText(firstName),
      html: autoReplyHtml(firstName),
    });

    if (autoReply.error) {
      console.error("[contact] auto-reply email error:", autoReply.error);
      return NextResponse.json(
        { error: "Failed to send confirmation email." },
        { status: 502 },
      );
    }

    const zapierWebhookUrl = process.env.ZAPIER_WEBHOOK_URL;
    if (zapierWebhookUrl) {
      try {
        const zapResponse = await fetch(zapierWebhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            firstName,
            lastName,
            email,
            phone: data.phone ?? "",
            company,
            jobTitle: data.jobTitle ?? "",
            challenge: data.challenge ?? "",
            businessType: data.businessType ?? "",
            hearAboutUs: data.hearAboutUs ?? "",
            hearAboutUsOther: data.hearAboutUsOther ?? "",
            source: "Website Contact Form",
            stage: "New Inquiry",
            submittedAt: new Date().toISOString(),
          }),
        });

        if (!zapResponse.ok) {
          console.error(
            "[contact] zapier webhook returned non-OK status:",
            zapResponse.status,
          );
        }
      } catch (zapErr) {
        console.error("[contact] zapier webhook error:", zapErr);
      }
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    console.error("[contact] unexpected error while sending email:", err);
    return NextResponse.json(
      { error: "An unexpected error occurred while sending email." },
      { status: 500 },
    );
  }
}
