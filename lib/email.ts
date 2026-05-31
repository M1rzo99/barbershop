import nodemailer from "nodemailer";

function createTransport() {
  return nodemailer.createTransport({
    host:   process.env.EMAIL_HOST   ?? "smtp.gmail.com",
    port:   Number(process.env.EMAIL_PORT ?? 587),
    secure: process.env.EMAIL_SECURE === "true",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
}

export async function sendEmail(opts: {
  to:      string;
  subject: string;
  html:    string;
}): Promise<void> {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.warn("[email] EMAIL_USER or EMAIL_PASS not set — skipping");
    return;
  }

  const transport = createTransport();
  await transport.sendMail({
    from:    `"Fade & Blade" <${process.env.EMAIL_USER}>`,
    to:      opts.to,
    subject: opts.subject,
    html:    opts.html,
  });
}
