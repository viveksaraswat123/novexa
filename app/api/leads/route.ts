import { NextResponse } from "next/server";
import { Resend } from "resend";

type LeadPayload = {
  service: string;
  product: string;
  region: string;
  specs: string;
  volume: string;
  customVolume: string;
  timeline: string;
  name: string;
  company: string;
  email: string;
  phone: string;
};

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function field(label: string, value: string) {
  if (!value) return "";
  return `
    <tr>
      <td style="padding:10px 0;border-bottom:1px solid #e6ebf3;">
        <div style="font-family:monospace,'Courier New';font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#5b6477;margin-bottom:3px;">${escapeHtml(label)}</div>
        <div style="font-size:15px;color:#0a1628;line-height:1.5;">${escapeHtml(value)}</div>
      </td>
    </tr>`;
}

function buildLeadEmailHtml(opts: {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  product: string;
  region: string;
  volume: string;
  timeline: string;
  specs: string;
  isPriority: boolean;
}) {
  const { name, company, email, phone, service, product, region, volume, timeline, specs, isPriority } = opts;

  return `
  <div style="background:#f8f9fb;padding:32px 16px;font-family:-apple-system,Segoe UI,Roboto,sans-serif;">
    <div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e6ebf3;">

      <!-- header -->
      <div style="background:#0a1628;padding:28px 28px 24px;">
        <div style="font-size:24px;font-weight:800;letter-spacing:-.01em;color:#ffffff;margin-bottom:6px;">Novexa Global</div>
        <div style="font-size:14px;font-weight:500;color:#c7d3e6;">New Business Inquiry</div>
      </div>

      ${
        isPriority
          ? `<div style="background:#fff7ed;border-bottom:1px solid #fed7aa;padding:10px 28px;font-size:13px;font-weight:600;color:#c2410c;">
              &#9889; Priority - ASAP timeline or large quantity
            </div>`
          : ""
      }

      <!-- lead summary -->
      <div style="padding:24px 28px 8px;">
        <div style="font-size:19px;font-weight:700;color:#0a1628;">${escapeHtml(name)}</div>
        ${company ? `<div style="font-size:14px;color:#5b6477;margin-top:2px;">${escapeHtml(company)}</div>` : ""}
      </div>

      <!-- quick actions -->
      <div style="padding:16px 28px 8px;">
        <table role="presentation" style="border-collapse:collapse;">
          <tr>
            <td style="padding-right:10px;">
              <a href="mailto:${encodeURIComponent(email)}" style="display:inline-block;background:#f97316;color:#ffffff;text-decoration:none;font-size:13px;font-weight:600;padding:10px 18px;border-radius:8px;">Reply by Email</a>
            </td>
            ${
              phone
                ? `<td>
                    <a href="tel:${encodeURIComponent(phone)}" style="display:inline-block;background:#ffffff;color:#0a1628;text-decoration:none;font-size:13px;font-weight:600;padding:10px 18px;border-radius:8px;border:1px solid #e6ebf3;">Call ${escapeHtml(phone)}</a>
                  </td>`
                : ""
            }
          </tr>
        </table>
      </div>

      <!-- details -->
      <div style="padding:8px 28px 24px;">
        <table role="presentation" style="width:100%;border-collapse:collapse;">
          ${field("Email", email)}
          ${field("Phone", phone)}
          ${field("Service", service)}
          ${field("What they're building", product)}
          ${field("Region", region)}
          ${field("Quantity", volume)}
          ${field("Timeline", timeline)}
          ${field("Specifications", specs)}
        </table>
      </div>

      <!-- footer -->
      <div style="background:#f8f9fb;padding:14px 28px;border-top:1px solid #e6ebf3;font-size:12px;color:#5b6477;">
        Sent automatically from the Novexa Global website contact form.
      </div>
    </div>
  </div>`;
}

export async function POST(req: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const notifyTo = process.env.LEAD_NOTIFICATION_EMAIL;

  if (!apiKey || !notifyTo) {
    console.error("Lead submission failed: RESEND_API_KEY or LEAD_NOTIFICATION_EMAIL not configured");
    return NextResponse.json({ error: "Server not configured" }, { status: 500 });
  }

  let data: LeadPayload;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const name = (data.name || "").trim();
  const email = (data.email || "").trim();

  if (!name || !/\S+@\S+\.\S+/.test(email)) {
    return NextResponse.json({ error: "Name and a valid email are required" }, { status: 400 });
  }

  const volume = data.volume === "Custom" && data.customVolume ? `Custom - ${data.customVolume}` : data.volume;
  const largeQuantity = ["1000-5000", "5000-20000"].includes(data.volume) || (data.volume === "Custom" && Number(data.customVolume) >= 1000);
  const isPriority = data.timeline === "ASAP" || largeQuantity;

  const resend = new Resend(apiKey);

  try {
    await resend.emails.send({
      from: "Novexa Website <onboarding@resend.dev>",
      to: notifyTo,
      replyTo: email,
      subject: `${isPriority ? "⚡ " : ""}New lead: ${name}${data.company ? ` (${data.company})` : ""}`,
      html: buildLeadEmailHtml({
        name,
        company: data.company,
        email,
        phone: data.phone,
        service: data.service,
        product: data.product,
        region: data.region,
        volume,
        timeline: data.timeline,
        specs: data.specs,
        isPriority,
      }),
    });
  } catch (err) {
    console.error("Failed to send lead notification email", err);
    return NextResponse.json({ error: "Failed to send notification" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
