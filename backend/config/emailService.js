
import nodemailer from "nodemailer";

const emailUser = process.env.EMAIL_USER?.trim();
const emailPassword = process.env.EMAIL_APP_PASSWORD?.replace(/\s/g, "");

console.log("Email configuration:", {
  EMAIL_USER_PRESENT: Boolean(emailUser),
  EMAIL_APP_PASSWORD_PRESENT: Boolean(emailPassword),
});

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: emailUser,
    pass: emailPassword,
  },
});

export const sendOTPEmail = async (email, otp) => {
  await transporter.sendMail({
    from: `"AgroSmart" <${emailUser}>`,
    to: email,
    subject: "Your AgroSmart Verification Code",
    html: `
      <h2>Welcome to AgroSmart 🌱</h2>
      <p>Your verification code is:</p>
      <h1>${otp}</h1>
      <p>This code expires in 10 minutes.</p>
    `,
  });
};
