import { Resend } from "resend";

// Lead notification emails (audit requests and contact form) via Resend.
//
// The Resend client is created lazily: `new Resend()` throws when no API key is
// set, and doing that at import time crashed the whole serverless function, so
// every form submission failed with a 500.
//
// Configuration (environment variables):
//   RESEND_API_KEY      required to send anything
//   NOTIFY_FROM_EMAIL   optional sender, e.g. "TwoClicks <hello@twoclicksmedia.com>"
//                       (needs a domain verified in Resend). Defaults to Resend's
//                       test sender, which can only deliver to the Resend account's
//                       own address.
const RECIPIENTS = ["hello@twoclicksmedia.com", "vrajtalatii@gmail.com"];
const DEFAULT_FROM = "TwoClicks <onboarding@resend.dev>";

function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function row(label: string, value: unknown): string {
  return `<p><strong>${escapeHtml(label)}:</strong> ${escapeHtml(value) || "Not provided"}</p>`;
}

async function notify(subject: string, html: string): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("RESEND_API_KEY not set: skipping lead notification email.");
    return;
  }
  const resend = new Resend(apiKey);
  const from = process.env.NOTIFY_FROM_EMAIL || DEFAULT_FROM;

  // One email per recipient, so a recipient Resend refuses (for example while the
  // test sender is in use) can't stop the others from being notified.
  const results = await Promise.allSettled(
    RECIPIENTS.map((to) => resend.emails.send({ from, to: [to], subject, html })),
  );
  results.forEach((result, i) => {
    if (result.status === "rejected") {
      console.error(`Lead notification to ${RECIPIENTS[i]} failed:`, result.reason);
    } else if (result.value.error) {
      console.error(`Lead notification to ${RECIPIENTS[i]} failed:`, result.value.error);
    }
  });
}

export async function sendAuditNotificationEmail(data: {
  storeUrl: string;
  monthlyTraffic: string;
  monthlyRevenue: string;
  mainChallenge: string;
  email: string;
  whatsapp?: string | null;
}) {
  await notify(
    `New audit request from ${data.email}`,
    `<h2>New audit request</h2>
${row("Store URL", data.storeUrl)}
${row("Email", data.email)}
${row("WhatsApp", data.whatsapp)}
${row("Monthly traffic", data.monthlyTraffic)}
${row("Monthly revenue", data.monthlyRevenue)}
<p><strong>Main challenge:</strong></p>
<p>${escapeHtml(data.mainChallenge)}</p>`,
  );
}

export async function sendContactNotificationEmail(data: {
  storeUrl: string;
  challenge: string;
  email: string;
  whatsapp?: string | null;
}) {
  await notify(
    `New contact form message from ${data.email}`,
    `<h2>New contact form message</h2>
${row("Store URL", data.storeUrl)}
${row("Email", data.email)}
${row("WhatsApp", data.whatsapp)}
<p><strong>Message:</strong></p>
<p>${escapeHtml(data.challenge)}</p>`,
  );
}
