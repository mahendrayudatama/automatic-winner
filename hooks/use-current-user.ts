import { useSession } from "next-auth/react";
import { set } from "zod";

export const useCurrentUser = () => {
  const session = useSession();
  const { data, status } = session;

  return session.data?.user;
};
