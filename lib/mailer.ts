import nodemailer from "nodemailer";

export async function sendOtpEmail(to: string, otp: string) {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) throw new Error("SMTP not configured");

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
  const html = `
    <div style="font-family: Arial, sans-serif;">
        <h2>Your verification code</h2>
        <p style="font-size: 20px; font-weight: bold;">${otp}</p>
        <p>This code will expire in 5 minutes.</p>
    </div>
`;
  await transporter.sendMail({
    from: user,
    to,
    subject: "Your varification code",
    html,
  });
}
