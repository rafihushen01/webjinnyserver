// utils/resend.js
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendOtpEmail = async (email, otp) => {
  try {
    const response = await resend.emails.send({
      from: "WebJinny <onboarding@resend.dev>",
      to: email,
      subject: "Your WebJinny OTP Code",
      html: `
        <div style="font-family:sans-serif">
          <h2>🔐 Your OTP Code</h2>
          <p>Your verification code is:</p>
          <h1 style="letter-spacing:4px">${otp}</h1>
          <p>This code will expire in 5 minutes.</p>
        </div>
      `,
    });

    console.log("📧 OTP SENT:", response);
  } catch (error) {
    console.log("❌ RESEND ERROR:", error);
    throw new Error("Failed to send OTP");
  }
};