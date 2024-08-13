"use server";

import { MoneyFlowSchema } from "@/schemas";
import * as z from "zod";
import { db } from "@/lib/db";

export const addMoneyFlow = async (values: z.infer<typeof MoneyFlowSchema>) => {
  const validatedField = MoneyFlowSchema.safeParse(values);

  if (!validatedField.success) {
    return {
      error: "Invalid Fields",
    };
  }

  const { userId, amount, currency, category, description } =
    validatedField.data;
  try {
    await db.moneyFlow.create({
      data: {
        userId,
        amount,
        currency,
        category,
        description,
      },
    });
    console.log(userId, amount, currency, category, description);
  } catch (error) {
    return null;
  }
};



