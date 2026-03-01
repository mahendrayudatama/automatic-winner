import { auth } from "@/auth";
import { SettingsActions } from "@/components/settings/settings-actions";
import { UserInfo } from "@/components/user-info";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { redirect } from "next/navigation";

const SettingsPage = async () => {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/auth/login");
  }

  return (
    <div className="flex h-screen flex-col items-center justify-center gap-y-4 self-center">
      <UserInfo label="User Info" user={session.user} />
      <Button asChild>
        <Link href="/dashboard">go to dashboard</Link>
      </Button>
      <SettingsActions userId={session.user.id} />
    </div>
  );
};

export default SettingsPage;
