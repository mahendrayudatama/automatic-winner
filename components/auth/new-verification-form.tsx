"use client"

import { CardWrapper } from "./card-wrapper";
import { BeatLoader, BounceLoader } from "react-spinners";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { newVerification } from "@/action/new-verification";
import { FormError } from "../form-error";
import { FormSuccess } from "../form-success";
import { useTheme } from "next-themes"

export const NewVerificationForm = () => {
    const { resolvedTheme, setTheme } = useTheme()
    const [error, setError] = useState<string | undefined>();
    const [success, setSuccess] = useState<string | undefined>();

    const searchParams = useSearchParams();
    const token = searchParams.get("token");

    const loadingColor = resolvedTheme === "light" ? "#2f2f2f" : "#2f2f2f";

    // let loadingIcon =useRef<>;
    // if (resolvedTheme === "light") {
    //     loadingIcon = <BeatLoader color="#2f2f2f" />;
    // } else if (resolvedTheme === "dark") {
    //     loadingIcon = <BeatLoader color="#ffffff" />;
    // }
    const onSubmit = useCallback(async () => {
        if (success || error) {
            return
        }
        if (!token) {
            setError("Missing token");
            return;
        }
        newVerification(token).then((data) => {
            setSuccess(data.success);
            setError(data.error);
        }).catch((err) => {
            setError(err.message);
        });
    }, [token, error, success]);

    const loadingIcon = useCallback(() => {
        if (resolvedTheme === "light") {
            return <BeatLoader color="#2f2f2f" />;
        } else if (resolvedTheme === "dark") {
            return <BeatLoader color="#ffffff" />;
        }
    }, [resolvedTheme]);

    useEffect(() => {
        onSubmit();
        loadingIcon();
    }, [onSubmit, loadingIcon]);



    return (
        <CardWrapper
            headerLabel="Email verification"
            backButtonHref="/auth/login"
            backButtonLabel="Back to login"
            headerDesc={!success && !error ? "Please wait while we verify your email address" : ""}
        >
            <div className="flex items-center justify-center w-full">
                {!success && !error && <BeatLoader color="#818181" />}
                <FormSuccess message={success} />
                {!success && (<FormError message={error} />)}
            </div>
        </CardWrapper>
    );
}
