"use server";

import { LoginSchema } from "../schemas";
import { z } from "zod";
import { signIn } from "@/auth";
import { DEFAULT_LOGIN_REDIRECT } from "@/routes";
import { AuthError } from "next-auth";
import { generateVerificationToken } from "@/lib/tokens";
import { getUserbyEmail } from "@/data/user";
import { sendEmailVerification } from "@/lib/mail";

export const login = async (values: z.infer<typeof LoginSchema>) => {
  const validatedField = LoginSchema.safeParse(values);

  if (!validatedField.success) {
    return {
      error: "Invalid Fields",
    };
  }
  const { email, password } = validatedField.data;

  const existingUser = await getUserbyEmail(email);
  if (!existingUser || !existingUser.email || !existingUser.password) {
    return {
      error: "Account does not exist",
    };
  }
  if (!existingUser.emailVerified) {
    const verificationToken = await generateVerificationToken(
      existingUser.email
    );
    await sendEmailVerification(verificationToken.email, verificationToken.token);

    return {
      success: "Confirmation email sent! Please check your email",
    };
  }

  try {
    await signIn("credentials", {
      email,
      password
    });
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case "CredentialsSignin":
          return { error: "Invalid credentials" };
        default:
          return { error: "An error occurred" };
      }
    }
    throw error;
  }
};
