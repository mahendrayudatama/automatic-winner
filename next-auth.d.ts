import { Role } from "@prisma/client";
import { JWT } from "next-auth/jwt";
import { DefaultSession } from "next-auth";

export type ExtendedUser = DefaultSession["user"] & {
  id: string;
  role: Role;
};

declare module "next-auth" {
  interface Session {
    user: ExtendedUser;
  }
}

declare module "next-auth/jwt" {
  /** Returned by the `jwt` callback and `auth`, when using JWT sessions */
  interface JWT {
    /** Adding role to jwt session */
    role?: ExtendedUser["role"];
  }
}
