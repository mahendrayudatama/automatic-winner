"use client";

import MainCardWrapper from "@/components/main/card-wrapper-main";
import { Overview } from "@/components/main/overview";
import { RecentSales } from "@/components/main/recent-sales";
import TeamSwitcher from "@/components/main/team-switcher";
import { UserNav } from "@/components/main/user-nav";
import ThemeSwitch from "@/components/theme-switch";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { useSession, signOut } from "next-auth/react";
import Image from "next/image"

const DashboardPage = () => {
    const session = useSession();

    if (session.status !== 'authenticated') {
        setTimeout(() => { window.location.reload(); }, 10);
    }
    const onClick = () => {
        signOut({});
    }
    return (
        <div>
            {/* {JSON.stringify(session)} */}
            <div className="md:hidden">
                <Image
                    src="/examples/dashboard-light.png"
                    width={1280}
                    height={866}
                    alt="Dashboard"
                    className="block dark:hidden"
                />
                <Image
                    src="/examples/dashboard-dark.png"
                    width={1280}
                    height={866}
                    alt="Dashboard"
                    className="hidden dark:block"
                />
            </div>
            <div className="hidden flex-col md:flex">
                <div className="border-b">
                    <div className="flex h-16 items-center px-4">
                        <TeamSwitcher />
                        <div className="ml-auto flex items-center space-x-4">
                            <ThemeSwitch />
                            <UserNav name={session.data?.user.name as string}
                                email={session.data?.user.email as string}
                                logout={signOut}
                                image={session.data?.user.image} />
                        </div>
                    </div>
                </div>
            </div>
            <div className="space-y-4 mx-3 mt-3">
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <MainCardWrapper
                        title="Total Expense"
                        content="₹ 12,000"
                    />
                    <MainCardWrapper
                        title="Total Income"
                        content="₹ 13,000" />
                </div>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                    <Card className="col-span-4">
                        <CardHeader>
                            <CardTitle>Overview</CardTitle>
                        </CardHeader>
                        <CardContent className="pl-2">
                            <Overview />
                        </CardContent>
                    </Card>
                    <Card className="col-span-3">
                        <CardHeader>
                            <CardTitle>Recent Sales</CardTitle>
                            <CardDescription>
                                You made 265 sales this month.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <RecentSales />
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}

export default DashboardPage;