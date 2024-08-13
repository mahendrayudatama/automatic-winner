"use client"

import { Button } from '@/components/ui/button';
import { signOut } from 'next-auth/react';
import { useCurrentUser } from '@/hooks/use-current-user';

export const SettingsPage = (
    user: any
) => {

    const session = useCurrentUser();

    console.log(session);
    const onClick = () => {
        signOut({});
    }
    return (
        <div>
            {JSON.stringify(session)}
            <Button onClick={onClick} type='submit'>Log Out</Button>
        </div>
    );
}