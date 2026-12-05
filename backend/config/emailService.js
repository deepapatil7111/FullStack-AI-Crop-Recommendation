
import nodemailer from "nodemailer";

const emailUser = process.env.EMAIL_USER?.trim();

const emailPassword = process.env.EMAIL_APP_PASSWORD?.replace(/\s/g, "");

console.log("Email configuration:", {
  EMAIL_USER_PRESENT: Boolean(emailUser),
  EMAIL_APP_PASSWORD_PRESENT: Boolean(emailPassword),
});

if (!emailUser || !emailPassword) {
  console.error("Email configuration is missing in environment variables.");
}

const transporter = nodemailer.createTransport({
  service: "gmail",

  auth: {
    user: emailUser,
    pass: emailPassword,
  },

  connectionTimeout: 15000,
  greetingTimeout: 10000,
  socketTimeout: 20000,
});

export const sendOTPEmail = async (email, otp) => {
  try {
    if (!emailUser || !emailPassword) {
      throw new Error("Email environment variables are missing.");
    }

    const info = await transporter.sendMail({
      from: `"AgroSmart" <${emailUser}>`,
      to: email,

      subject: "Your AgroSmart Verification Code",

      text: `Your AgroSmart verification code is ${otp}. It expires in 10 minutes.`,

      html: `
        <div style="font-family: Arial; padding: 20px;">
          <h2>Welcome to AgroSmart 🌱</h2>
          <p>Your verification code is:</p>
          <h1 style="letter-spacing: 8px;">${otp}</h1>
          <p>This code expires in 10 minutes.</p>
          <p>Please do not share this code with anyone.</p>
        </div>
      `,
    });

    console.log("OTP email sent successfully:", {
      messageId: info.messageId,
      accepted: info.accepted,
    });

    return info;

  } catch (error) {
    console.error("OTP EMAIL ERROR:", error.message);
    throw error;
  }
};
