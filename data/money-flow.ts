import { db } from "@/lib/db";

export const getMoneyFlowById = async (id: string) => {
  try {
    const moneyFlow = await db.moneyFlow.findMany({
      where: {
        userId: id,
      },
    });
    return moneyFlow;
  } catch (error) {
    return null;
  }
};

export const getMoneyFlowByDate = async (id: string, date: string) => {
  try {
    const moneyFlow = await db.moneyFlow.findMany({
      where: {
        userId: id,
        createdAt: date,
      },
    });
    return moneyFlow;
  } catch (error) {
    return null;
  }
};

export const getMoneyFlowByCategory = async (id: string, category: string) => {
  try {
    const moneyFlow = await db.moneyFlow.findMany({
      where: {
        userId: id,
        category,
      },
    });
    return moneyFlow;
  } catch (error) {
    return null;
  }
};


