// Server-only. Sends the "new lead" notification email. Never imported from client
// components directly — only reached through public-actions.ts's createServerFn handler.
import nodemailer from "nodemailer";

let transporter: ReturnType<typeof nodemailer.createTransport> | undefined;

function getTransporter() {
  if (transporter) return transporter;
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD } = process.env;
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASSWORD) return undefined;
  transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: Number(SMTP_PORT) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
  });
  return transporter;
}

export async function notifyNewLead(lead: {
  id: number;
  name: string;
  phone: string;
  business: string;
  city: string;
  requirement: string;
  message: string | null;
}) {
  const to = process.env.LEAD_NOTIFY_EMAIL;
  const t = getTransporter();
  if (!t || !to) {
    console.warn("[leads] SMTP not configured — skipping notification email for lead", lead.id);
    return;
  }

  const lines = [
    `Name: ${lead.name}`,
    `Phone: ${lead.phone}`,
    `Business: ${lead.business}`,
    `City: ${lead.city}`,
    `Monthly requirement: ${lead.requirement}`,
    lead.message ? `Message: ${lead.message}` : undefined,
  ].filter(Boolean);

  await t.sendMail({
    from: process.env.SMTP_USER,
    to,
    subject: `New enquiry — ${lead.name} (${lead.business})`,
    text: lines.join("\n"),
    html: `<p>${lines.join("<br/>")}</p><p><a href="https://shreekhodiyarplastics.in/admin/leads">View in admin panel</a></p>`,
  });
}
