import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";
import * as mailchimp from "@mailchimp/mailchimp_marketing";
import { Resend } from "resend";

export const runtime = "nodejs";

const FROM_ADDRESS = "info@mentislogic.com";
const DISCOVERY_CALL_URL = "https://calendly.com/fernando-mentislogic/30min";
const PDF_PATH = "public/assets/MLC_Scale_Ready_Assessment_v1.pdf";

type LeadMagnetPayload = {
  firstName?: string;
  email?: string;
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function assessmentEmailHtml(firstName: string): string {
  const p =
    "margin:0 0 16px;font-size:16px;line-height:1.6;color:#1a1a1a;font-family:Arial,Helvetica,sans-serif;";
  return `
    <div style="max-width:560px;margin:0 auto;padding:8px;">
      <p style="${p}">${escapeHtml(firstName)},</p>
      <p style="${p}">Thank you for requesting the Scale-Ready Assessment.</p>
      <p style="${p}">Your copy is attached to this email. It takes five minutes to complete and most founders find it clarifying in ways a two-hour strategy session doesn't.</p>
      <p style="${p}">Be honest with yourself as you go through it. The results are only as useful as the clarity you bring to them.</p>
      <p style="${p}">When you are ready to discuss what you find — I am here.</p>
      <p style="margin:24px 0;">
        <a href="${DISCOVERY_CALL_URL}" style="display:inline-block;background:#0d9488;color:#fff;text-decoration:none;font-family:Arial,Helvetica,sans-serif;font-size:16px;font-weight:600;padding:14px 28px;border-radius:6px;">Book a Discovery Call →</a>
      </p>
      <p style="${p}">Your move.</p>
      <p style="${p}">
        Fernando Enriquez<br/>
        Founder &amp; Chief Strategist<br/>
        Mentis Logic Consulting<br/>
        <a href="https://mentislogic.com" style="color:#0d9488;">mentislogic.com</a>
      </p>
    </div>`;
}

function assessmentEmailText(firstName: string): string {
  return `${firstName},

Thank you for requesting the Scale-Ready Assessment.

Your copy is attached to this email. It takes five minutes to complete and most founders find it clarifying in ways a two-hour strategy session doesn't.

Be honest with yourself as you go through it. The results are only as useful as the clarity you bring to them.

When you are ready to discuss what you find — I am here.

Book a Discovery Call → ${DISCOVERY_CALL_URL}

Your move.

Fernando Enriquez
Founder & Chief Strategist
Mentis Logic Consulting
mentislogic.com`;
}

export async function POST(request: Request) {
  const apiKey = process.env.MAILCHIMP_API_KEY;
  const audienceId = process.env.MAILCHIMP_AUDIENCE_ID;
  const serverPrefix = process.env.MAILCHIMP_SERVER_PREFIX;

  if (!apiKey || !audienceId || !serverPrefix) {
    return NextResponse.json(
      { error: "Mailchimp is not configured." },
      { status: 500 },
    );
  }

  let data: LeadMagnetPayload;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 },
    );
  }

  const firstName = (data.firstName ?? "").trim();
  const email = (data.email ?? "").trim();

  if (!email) {
    return NextResponse.json(
      { error: "Email is required." },
      { status: 400 },
    );
  }

  mailchimp.setConfig({ apiKey, server: serverPrefix });

  try {
    const response = await mailchimp.lists.addListMember(audienceId, {
      email_address: email,
      status: "subscribed",
      merge_fields: { FNAME: firstName },
    });

    if ("status" in response && typeof response.status === "number") {
      console.error("[lead-magnet] mailchimp error response:", response);
      return NextResponse.json(
        { error: "Failed to add subscriber." },
        { status: 502 },
      );
    }
  } catch (err) {
    const body = (
      err as { response?: { body?: { title?: string; detail?: string } } }
    )?.response?.body;
    console.error("[lead-magnet] mailchimp error:", body ?? err);
    return NextResponse.json(
      { error: "Failed to add subscriber." },
      { status: 502 },
    );
  }

  // Subscriber added — deliver the assessment PDF via Resend.
  const resendApiKey = process.env.RESEND_API_KEY;
  if (!resendApiKey) {
    console.error(
      "[lead-magnet] RESEND_API_KEY missing; subscriber added but assessment not sent",
    );
    return NextResponse.json(
      { error: "Subscribed, but email delivery is not configured." },
      { status: 500 },
    );
  }

  try {
    const resend = new Resend(resendApiKey);
    const pdfBuffer = fs.readFileSync(path.join(process.cwd(), PDF_PATH));

    const delivery = await resend.emails.send({
      from: FROM_ADDRESS,
      to: email,
      subject: "Your Scale-Ready Assessment is here",
      html: assessmentEmailHtml(firstName),
      text: assessmentEmailText(firstName),
      attachments: [
        {
          filename: "MLC_Scale_Ready_Assessment.pdf",
          content: pdfBuffer,
          contentType: "application/pdf",
        },
      ],
    });

    if (delivery.error) {
      console.error("[lead-magnet] resend delivery error:", delivery.error);
      return NextResponse.json(
        { error: "Subscriber added, but the assessment email failed to send." },
        { status: 502 },
      );
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    console.error("[lead-magnet] assessment email error:", err);
    return NextResponse.json(
      { error: "Subscriber added, but the assessment email failed to send." },
      { status: 502 },
    );
  }
}
