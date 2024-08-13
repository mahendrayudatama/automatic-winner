"use client"

import {
    Card,
    CardContent,
    CardHeader,
    CardDescription,
    CardFooter,
    CardTitle
} from "@/components/ui/card";
import { Header } from "@/components/auth/header"
import { Label } from "@/components/ui/label";

import { Social } from "@/components/auth/social";
import { BackButton } from "@/components/auth/back-button";

interface CardWrapperProps {
    children?: React.ReactNode;
    headerLabel: string;
    headerDesc?: string;
    headerSizeBig?: boolean;
    backButtonLabel: string;
    backButtonHref: string;
    showSocial?: boolean;
    orLabel?: string;
}
/* eslint react/forbid-prop-types: 0 */
export const CardWrapper = ({
    children,
    headerLabel,
    headerDesc,
    headerSizeBig,
    backButtonLabel,
    backButtonHref,
    showSocial,
    orLabel
}: CardWrapperProps) => {
    return (
        <Card className="w-[350px]">
            <CardHeader>
                <Header label={headerLabel}
                    desc={headerDesc}
                    size={headerSizeBig} />
                {children}
            </CardHeader>
            <CardContent>
                <Label className="flex flex-col items-center">{orLabel}</Label>
            </CardContent>
            {showSocial && (
                <CardFooter>
                    <Social />
                </CardFooter>
            )}
            <CardFooter className="flex-col ">
                <BackButton
                    label={backButtonLabel}
                    href={backButtonHref} />
            </CardFooter>
        </Card>
    );
}

