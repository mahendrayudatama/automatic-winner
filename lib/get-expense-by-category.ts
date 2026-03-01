import { db } from "@/lib/db";

export async function getExpenseByCategory() {
  const result = await db.moneyFlow.groupBy({
    by: ["category"],
    _sum: {
      amount: true,
    },
  })

  return result.map((item) => ({
    name: item.category,
    value: item._sum.amount ?? 0,
  }))
}