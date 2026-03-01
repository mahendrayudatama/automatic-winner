"use client";

import { addMoneyFlow } from "@/action/money-flow";
import { Button } from "@/components/ui/button";
import { signOut } from "next-auth/react";

interface SettingsActionsProps {
  userId: string;
}

export const SettingsActions = ({ userId }: SettingsActionsProps) => {
  const handleAddData = async () => {
    await addMoneyFlow({
      userId,
      amount: 100,
      category: "test",
      description: "test",
      currency: "USD",
    });
  };

  return (
    <>
      <Button onClick={handleAddData}>add data</Button>
      <Button onClick={() => signOut()} type="button">
        Log Out
      </Button>
    </>
  );
};
