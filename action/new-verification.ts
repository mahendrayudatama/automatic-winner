"use server";

import { db } from "@/lib/db";
import { getUserbyEmail } from "@/data/user";
import { getVerificationTokenByToken } from "@/data/verification-token";

export const newVerification = async (token: string) => {
  const verificationToken = await getVerificationTokenByToken(token);

  if (!verificationToken) {
    return { error: "Invalid token" };
  }

  const hasExpired = new Date() > new Date(verificationToken.expires);

  if (hasExpired) {
    return { error: "Token has expired" };
  }
  const existingUser = await getUserbyEmail(verificationToken.email);

  if (!existingUser) {
    return { error: "Email does not exist" };
  }
  await db.user.update({
    where: { id: existingUser.id },
    data: {
      emailVerified: new Date(),
      email: verificationToken.email,
    },
  });

  await db.verificationToken.delete({
    where: { id: verificationToken.id },
  });

  return { success: "Email verified!" };
};
