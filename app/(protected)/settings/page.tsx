"use client"

import { Button } from '@/components/ui/button';
import { useSession, signOut } from 'next-auth/react';
import { useCurrentUser } from '@/hooks/use-current-user';
import { UserInfo } from '@/components/user-info';
import Link from 'next/link';
import { addMoneyFlow } from '@/action/money-flow';
import { set } from 'zod';

const SettingsPage = () => {

  var session = useSession();

  const onClick = () => {
    signOut({});
  }
  const onClick2 = () => {
    addMoneyFlow({
      userId: session.data?.user.id as string,
      amount: 100,
      category: "test",
      description: "test",
      currency: "USD"
    });

    console.log('added data');
  }


  if (session.status !== 'authenticated') {
    setTimeout(() => { window.location.reload(); }, 10);
  }

  return (
    <div className='flex flex-col justify-center items-center gap-y-4 h-screen self-center'>
      <UserInfo
        label='User Info'
        user={session.data?.user} />
      <Button asChild>
        <Link href={"/dashboard"}>go to dashboard</Link>
      </Button>
      <Button onClick={onClick2} >add data</Button>
      <Button onClick={onClick} type='submit'>Log Out</Button>
    </div>
  );
}

export default SettingsPage;
