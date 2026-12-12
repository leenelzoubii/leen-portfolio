import nodemailer, { type Transporter } from "nodemailer";

export type MailRequest = {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  description: string;
  budgetMin: number;
  budgetMax: number;
  currency: string;
};

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://leen-portfolio.vercel.app";
const ownerEmail = process.env.EMAIL_TO || "leenelzoubi11@gmail.com";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function budgetLabel(request: MailRequest) {
  const format = (value: number) =>
    new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(value);
  return `${request.currency} ${format(request.budgetMin)} – ${format(request.budgetMax)}`;
}

export function isEmailConfigured() {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS &&
      process.env.EMAIL_TO,
  );
}

let transporter: Transporter | null = null;

function getTransport() {
  if (transporter) return transporter;

  if (!isEmailConfigured()) {
    throw new Error(
      "Email is not configured. Set SMTP_HOST, SMTP_USER, SMTP_PASS, EMAIL_FROM and EMAIL_TO.",
    );
  }

  const port = Number(process.env.SMTP_PORT || 465);

  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  return transporter;
}

function shell(title: string, body: string) {
  return `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#faf8f2;font-family:Helvetica,Arial,sans-serif;color:#171614;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:0 auto;background:#fffdf7;border:2px solid #171614;border-radius:16px;overflow:hidden;">
      <tr>
        <td style="background:#f8d2e0;border-bottom:2px solid #171614;padding:14px 20px;font-size:11px;letter-spacing:2px;text-transform:uppercase;font-weight:bold;">
          ${title}
        </td>
      </tr>
      <tr>
        <td style="padding:24px 20px;font-size:15px;line-height:1.65;">
          ${body}
        </td>
      </tr>
      <tr>
        <td style="border-top:1px dashed #d9d4c5;padding:16px 20px;font-size:12px;color:#57544b;">
          Leen El Zoubi · Data Scientist &amp; AI Engineer ·
          <a href="mailto:leenelzoubi11@gmail.com" style="color:#171614;">leenelzoubi11@gmail.com</a> ·
          <a href="${siteUrl}" style="color:#171614;">${siteUrl.replace(/^https?:\/\//, "")}</a>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function detailsBlock(request: MailRequest) {
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;margin:16px 0;font-size:14px;">
    <tr><td style="padding:6px 0;color:#57544b;width:120px;">Name</td><td style="padding:6px 0;"><strong>${escapeHtml(request.name)}</strong></td></tr>
    <tr><td style="padding:6px 0;color:#57544b;">Email</td><td style="padding:6px 0;">${escapeHtml(request.email)}</td></tr>
    <tr><td style="padding:6px 0;color:#57544b;">Budget</td><td style="padding:6px 0;">${budgetLabel(request)}</td></tr>
    <tr><td style="padding:6px 0;color:#57544b;">Request ID</td><td style="padding:6px 0;font-family:monospace;">${request.id}</td></tr>
  </table>
  <div style="background:#faf8f2;border:1px solid #d9d4c5;border-radius:10px;padding:14px 16px;margin:12px 0;">
    <div style="font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#57544b;margin-bottom:8px;">Project description</div>
    <div style="white-space:pre-wrap;">${escapeHtml(request.description)}</div>
  </div>`;
}

/** Automatic confirmation sent to the person who submitted the form. */
export async function sendConfirmation(request: MailRequest) {
  const body = `
    <p style="margin:0 0 12px;">Hi ${escapeHtml(request.name.split(" ")[0])},</p>
    <p style="margin:0 0 12px;">Thank you for reaching out about your project. This is an automatic confirmation that your request came through — I read every message personally.</p>
    ${detailsBlock(request)}
    <p style="margin:0 0 12px;">I will review the details and reply to this address, usually within 2–3 business days. If anything changes in the meantime, just reply to this email.</p>
    <p style="margin:0;">Talk soon,<br /><strong>Leen El Zoubi</strong><br />Data Scientist &amp; AI Engineer</p>`;

  await getTransport().sendMail({
    from: `"Leen El Zoubi" <${process.env.EMAIL_FROM || process.env.SMTP_USER}>`,
    to: request.email,
    subject: "Thanks — I received your project request",
    text: `Hi ${request.name},\n\nThank you for reaching out about your project. This is an automatic confirmation that your request came through — I read every message personally.\n\nProject description:\n${request.description}\n\nBudget: ${budgetLabel(request)}\nRequest ID: ${request.id}\n\nI will review the details and reply to this address, usually within 2–3 business days.\n\nTalk soon,\nLeen El Zoubi\n${siteUrl}`,
    html: shell("Project request received", body),
  });
}

/** Copy of the request delivered to Leen so she can reply personally. */
export async function sendOwnerNotification(request: MailRequest) {
  const body = `
    <p style="margin:0 0 12px;"><strong>New freelance request</strong> from ${escapeHtml(request.name)}.</p>
    ${detailsBlock(request)}
    <p style="margin:0 0 4px;color:#57544b;font-size:13px;">Submitted ${new Date(request.createdAt).toUTCString()}</p>
    <p style="margin:16px 0 0;"><a href="mailto:${escapeHtml(request.email)}" style="display:inline-block;background:#171614;color:#faf8f2;padding:10px 16px;border-radius:8px;text-decoration:none;font-weight:bold;">Reply to ${escapeHtml(request.name.split(" ")[0])}</a></p>`;

  await getTransport().sendMail({
    from: `"Portfolio requests" <${process.env.EMAIL_FROM || process.env.SMTP_USER}>`,
    to: ownerEmail,
    replyTo: request.email,
    subject: `New request — ${request.name} (${request.currency} ${request.budgetMin}–${request.budgetMax})`,
    text: `New freelance request from ${request.name} <${request.email}>\n\nBudget: ${budgetLabel(request)}\n\n${request.description}\n\nRequest ID: ${request.id}\nSubmitted: ${request.createdAt}`,
    html: shell("New freelance request", body),
  });
}
