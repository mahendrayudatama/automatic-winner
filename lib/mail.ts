import ExpenseTrackerVerificationPasswordEmail from "@/helper/mail";
import exp from "constants";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);
const domain = process.env.NEXT_PUBLIC_APP_URL;

export const sendEmailVerification = async (email: string, token: string) => {
  const confirmLink = `${domain}/auth/new-verification?token=${token}`;

  await resend.emails.send({
    from: "mail@unpushed.online",
    to: email,
    subject: "Please verify your email",
    react: ExpenseTrackerVerificationPasswordEmail({
      resetPasswordLink: confirmLink,
    }),
  });
};

export const sendPasswordResetEmail = async (email: string, token: string) => {
  const resetLink = `${domain}/auth/new-password?token=${token}`;

  await resend.emails.send({
    from: "mail@unpushed.online",
    to: email,
    subject: "Password Reset",
    react: ExpenseTrackerVerificationPasswordEmail({
      resetPasswordLink: resetLink,
    }),
  });
};
