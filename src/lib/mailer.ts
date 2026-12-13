import nodemailer from "nodemailer";

export type MailDeliveryResult = "sent" | "not_configured" | "failed";

type MailMessage = {
  to: string;
  subject: string;
  text: string;
  html: string;
};

type SmtpConfig = {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  password: string;
  from: string;
};

function getSmtpConfig(): SmtpConfig | null {
  const host = process.env.SMTP_HOST?.trim();
  const port = Number(process.env.SMTP_PORT || 465);
  const user = process.env.SMTP_USER?.trim();
  const password = process.env.SMTP_PASS;
  const from = process.env.SMTP_FROM?.trim();
  if (!host || !Number.isInteger(port) || port < 1 || port > 65535 || !user || !password || !from) return null;
  return {
    host,
    port,
    secure: process.env.SMTP_SECURE === "true" || port === 465,
    user,
    password,
    from,
  };
}

let cachedTransporter: ReturnType<typeof nodemailer.createTransport> | null = null;
let cachedConfigKey = "";

function getTransporter(config: SmtpConfig) {
  const key = `${config.host}:${config.port}:${config.user}:${config.from}`;
  if (!cachedTransporter || key !== cachedConfigKey) {
    cachedTransporter = nodemailer.createTransport({
      host: config.host,
      port: config.port,
      secure: config.secure,
      requireTLS: !config.secure,
      auth: { user: config.user, pass: config.password },
      connectionTimeout: 8_000,
      greetingTimeout: 8_000,
      socketTimeout: 12_000,
    });
    cachedConfigKey = key;
  }
  return cachedTransporter;
}

/** Sends mail from server-only SMTP credentials and never leaks provider errors. */
export async function sendMail(message: MailMessage): Promise<MailDeliveryResult> {
  const config = getSmtpConfig();
  if (!config) return "not_configured";
  try {
    await getTransporter(config).sendMail({
      from: config.from,
      to: message.to,
      subject: message.subject,
      text: message.text,
      html: message.html,
    });
    return "sent";
  } catch {
    return "failed";
  }
}

export function isSmtpConfigured(): boolean {
  return getSmtpConfig() !== null;
}
