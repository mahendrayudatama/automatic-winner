import { auth } from "@/auth";
import MainCardWrapper from "@/components/main/card-wrapper-main";
import { RecentSales } from "@/components/main/recent-sales";
import TeamSwitcher from "@/components/main/team-switcher";
import { UserNav } from "@/components/main/user-nav";
import ThemeSwitch from "@/components/theme-switch";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { redirect } from "next/navigation";
import { getExpenseByCategory } from "@/lib/get-expense-by-category"
import { ChartPieDonutText } from "@/components/ui/chart-pie-donut-text";
import { ChartBarDefault } from "@/components/ui/chart-bar-defaault";


const DashboardPage = async () => {
  const session = await auth();
  const data = await getExpenseByCategory()

  if (!session?.user) {
    redirect("/auth/login");
  }

  return (
    <div>
      <div className="hidden flex-col md:flex">
        <div className="border-b">
          <div className="flex h-16 items-center px-4">
            <TeamSwitcher />
            <div className="ml-auto flex items-center space-x-4">
              <ThemeSwitch />
              <UserNav
                name={session.user.name ?? "Anonymous"}
                email={session.user.email ?? "no-email"}
                image={session.user.image}
              />
            </div>
          </div>
        </div>
      </div>
      <div className="mx-3 mt-3 space-y-4">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {/* <MainCardWrapper title="Total Expense" content="₹ 12,000" />
          <MainCardWrapper title="Total Income" content="₹ 13,000" />
          <MainCardWrapper title="Total Savings" content="₹ 1,000" />
          <MainCardWrapper title="Total Balance" content="₹ 15,000" /> */}
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-12">
          <Card className="col-span-3">
            <CardHeader>
              <CardTitle>Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ChartPieDonutText />
              <ChartBarDefault />
            </CardContent>
          </Card>
          <Card className="col-span-3">
            <CardHeader>
              <CardTitle>Expense by Category</CardTitle>
              <CardDescription>January - June 2024</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <MainCardWrapper title="Total Expense" content="₹ 12,000" />
              <MainCardWrapper title="Total Income" content="₹ 13,000" />
              <MainCardWrapper title="Total Savings" content="₹ 1,000" />
              <MainCardWrapper title="Total Balance" content="₹ 15,000" />
            </CardContent>
          </Card>
          <Card className="col-span-6">
            <CardHeader>
              <CardTitle>Transactions History</CardTitle>
              <CardDescription>You made 265 transactions this month.</CardDescription>
            </CardHeader>
            <CardContent>
              <RecentSales />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
