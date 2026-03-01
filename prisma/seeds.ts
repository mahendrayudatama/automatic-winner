import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

async function main() {
  const userId = "user_1"

  await prisma.moneyFlow.createMany({
    data: [
      // JAN
      {
        userId,
        category: "Food",
        description: "Lunch",
        amount: 120000,
        currency: "IDR",
        createdAt: new Date("2024-01-05"),
      },
      {
        userId,
        category: "Transport",
        description: "Grab ride",
        amount: 75000,
        currency: "IDR",
        createdAt: new Date("2024-01-10"),
      },
      {
        userId,
        category: "Shopping",
        description: "Uniqlo",
        amount: 450000,
        currency: "IDR",
        createdAt: new Date("2024-01-15"),
      },

      // FEB
      {
        userId,
        category: "Bills",
        description: "Electricity",
        amount: 300000,
        currency: "IDR",
        createdAt: new Date("2024-02-03"),
      },
      {
        userId,
        category: "Food",
        description: "Dinner",
        amount: 180000,
        currency: "IDR",
        createdAt: new Date("2024-02-08"),
      },
      {
        userId,
        category: "Entertainment",
        description: "Cinema",
        amount: 100000,
        currency: "IDR",
        createdAt: new Date("2024-02-18"),
      },

      // MAR
      {
        userId,
        category: "Food",
        description: "Cafe",
        amount: 95000,
        currency: "IDR",
        createdAt: new Date("2024-03-04"),
      },
      {
        userId,
        category: "Transport",
        description: "Fuel",
        amount: 200000,
        currency: "IDR",
        createdAt: new Date("2024-03-09"),
      },
      {
        userId,
        category: "Bills",
        description: "Internet",
        amount: 350000,
        currency: "IDR",
        createdAt: new Date("2024-03-15"),
      },

      // APR
      {
        userId,
        category: "Shopping",
        description: "Shoes",
        amount: 650000,
        currency: "IDR",
        createdAt: new Date("2024-04-07"),
      },
      {
        userId,
        category: "Food",
        description: "Groceries",
        amount: 400000,
        currency: "IDR",
        createdAt: new Date("2024-04-12"),
      },
      {
        userId,
        category: "Entertainment",
        description: "Spotify",
        amount: 54000,
        currency: "IDR",
        createdAt: new Date("2024-04-20"),
      },
    ],
  })

  console.log("✅ Seeded money flow data")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })