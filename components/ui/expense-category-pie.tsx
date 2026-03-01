"use client"

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

type Props = {
  data: {
    name: string
    value: number
  }[]
}

const COLORS = [
  "#f97316",
  "#fb923c",
  "#fdba74",
  "#ea580c",
  "#ffedd5",
  "#c2410c",
]

export default function ExpenseCategoryPie({ data }: Props) {
  const total = data.reduce((acc, item) => acc + item.value, 0)

  return (
    <Card className="bg-neutral-900 border-neutral-800">
      <CardHeader>
        <CardTitle className="text-white">
          Expense by Category
        </CardTitle>
      </CardHeader>

      <CardContent>
        <div className="flex flex-col lg:flex-row items-center gap-8">
          
          {/* Chart */}
          <div className="relative h-72 w-72">
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={70}
                  outerRadius={100}
                  paddingAngle={4}
                  cornerRadius={8}
                  animationDuration={800}
                >
                  {data.map((_, index) => (
                    <Cell
                      key={index}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>

                <Tooltip
                  contentStyle={{
                    backgroundColor: "#111",
                    border: "1px solid #333",
                    borderRadius: "12px",
                    color: "#fff",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>

            {/* Center Total */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="text-center">
                <p className="text-neutral-400 text-sm">Total</p>
                <p className="text-white font-bold text-xl">
                  Rp {total.toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          {/* Custom Legend */}
          <div className="flex flex-col gap-3 w-full">
            {data.map((item, index) => (
              <div
                key={item.name}
                className="flex items-center justify-between bg-neutral-800 rounded-xl px-4 py-2"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{
                      backgroundColor:
                        COLORS[index % COLORS.length],
                    }}
                  />
                  <span className="text-neutral-300 text-sm">
                    {item.name}
                  </span>
                </div>

                <span className="text-white font-medium text-sm">
                  Rp {item.value.toLocaleString()}
                </span>
              </div>
            ))}
          </div>

        </div>
      </CardContent>
    </Card>
  )
}