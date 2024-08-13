"use server";

import { RegisterSchema } from "@/schemas";
import { z } from "zod";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";
import { getUserbyEmail } from "@/data/user";
import { generateVerificationToken } from "@/lib/tokens";
import { sendEmailVerification } from "@/lib/mail";
import { capitalizeFirstLetter } from "@/lib/utils";

export const register = async (values: z.infer<typeof RegisterSchema>) => {
  const validatedField = RegisterSchema.safeParse(values);

  if (!validatedField.success) {
    return {
      error: validatedField.error.errors[0].message,
    };
  }
  const { name, email, password } = validatedField.data;
  const hashedPassword = await bcrypt.hash(password, 10);

  const userExist = await getUserbyEmail(email);
  if (userExist) {
    return {
      error: "Email already in use",
    };
  }
  await db.user.create({
    data: {
      name: capitalizeFirstLetter(name),
      email,
      password: hashedPassword,
    },
  });

  const verificationToken = await generateVerificationToken(email);
  await sendEmailVerification(verificationToken.email, verificationToken.token);

  return {
    success: "Confirmation email sent",
  };
};
