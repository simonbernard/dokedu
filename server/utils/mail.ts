import nodemailer from "nodemailer"

function isSecure(value: unknown) {
  return value === true || value === "true" || value === "1"
}

export function useMail() {
  const config = useRuntimeConfig()
  const host = String(config.smtpHost || "")
  const fromDefault = String(config.smtpFrom || "")

  if (!host) {
    throw createError({ statusCode: 500, message: "SMTP is not configured (NUXT_SMTP_HOST)." })
  }

  const port = Number(config.smtpPort || 587)
  const tlsServername = String(config.smtpTlsServername || host)
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: isSecure(config.smtpSecure) || port === 465,
    auth:
      config.smtpUser && config.smtpPassword
        ? {
            user: String(config.smtpUser),
            pass: String(config.smtpPassword)
          }
        : undefined,
    tls: {
      servername: tlsServername
    }
  })

  async function sendEmail(message: { from?: string; to: string; subject: string; htmlBody: string; textBody?: string }) {
    const from = message.from || fromDefault
    if (!from) {
      throw createError({ statusCode: 500, message: "SMTP from address is not configured (NUXT_SMTP_FROM)." })
    }

    return transporter.sendMail({
      from,
      to: message.to,
      subject: message.subject,
      html: message.htmlBody,
      text: message.textBody
    })
  }

  return { sendEmail }
}
