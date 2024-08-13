"use client"

import * as React from "react"
import * as z from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { CardWrapper } from "@/components/auth/card-wrapper"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage
} from "@/components/ui/form"
import { useForm } from "react-hook-form"
import { NewPasswordSchema } from "@/../../schemas"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { FormError } from "@/components/form-error"
import { FormSuccess } from "@/components/form-success"
import { newPassword } from "@/action/new-password"
import { Loader2 } from "lucide-react"
import { redirect, useSearchParams } from "next/navigation"
import { DEFAULT_UNAUTORIZED_REDIRECT } from "@/routes"
import { useRouter } from 'next/navigation'

export const NewPasswordForm = () => {
    const router = useRouter()

    const searchParams = useSearchParams()
    const token = searchParams.get("token")

    const [isPending, startTransition] = React.useTransition()
    const [error, setError] = React.useState<string | undefined>("")
    const [success, setSuccess] = React.useState<string | undefined>("")

    const form = useForm<z.infer<typeof NewPasswordSchema>>({
        resolver: zodResolver(NewPasswordSchema),
        defaultValues: {
            password: "",
        }
    })


    const onSubmit = (data: z.infer<typeof NewPasswordSchema>) => {
        setError("")
        setSuccess("")

        console.log(data)
        startTransition(() => {
            newPassword(data, token)
                .then((data) => {
                    setError(data?.error)
                    setSuccess(data?.success)
                    if (data?.success) {
                        setTimeout(() => {
                            router.push(DEFAULT_UNAUTORIZED_REDIRECT)
                        }, 2500)
                    }
                })
        })
    }

    return (
        <CardWrapper
            headerLabel="Reset password"
            headerDesc="Input your new password"
            headerSizeBig={false}
            backButtonLabel="Back to login"
            backButtonHref="/auth/login">
            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-6">
                    <div className="space-y-4">
                        <FormField
                            control={form.control}
                            name="password"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>
                                        New Password
                                    </FormLabel>
                                    <FormControl>
                                        <Input {...field}
                                            disabled={isPending}
                                            type="password"
                                            placeholder="*********" />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                    </div>
                    <FormError message={error} />
                    <FormSuccess message={success} />
                    <Button
                        disabled={isPending}
                        className="w-full mb-4 "
                        type="submit">
                        {isPending ? <Loader2 className="mr-2 h-6 w-6 animate-spin" /> : "Reset password"}
                    </Button>
                </form>
            </Form>

        </CardWrapper>
    );
}
