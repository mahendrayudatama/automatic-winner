"use client"

import * as React from "react"
import * as z from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { CardWrapper } from "@/components/auth/card-wrapper"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from "@/components/ui/form"
import { useForm } from "react-hook-form"
import { LoginSchema } from "@/../../schemas"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { FormError } from "@/components/form-error"
import { FormSuccess } from "@/components/form-success"
import { login } from "@/action/login"
import { Loader2 } from "lucide-react"
import { BeatLoader } from "react-spinners"
import { useSearchParams } from "next/navigation"
import Link from "next/link"


export const LoginForm = () => {
  const searchParam = useSearchParams();
  const urlError = searchParam.get("error") === "OAuthAccountNotLinked"
    ? "Email already in use with different provider. Please login with the provider."
    : "";

  const [isPending, startTransition] = React.useTransition()
  const [error, setError] = React.useState<string | undefined>("")
  const [success, setSuccess] = React.useState<string | undefined>("")

  const form = useForm<z.infer<typeof LoginSchema>>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: "",
      password: ""
    }
  })


  const onSubmit = (data: z.infer<typeof LoginSchema>) => {
    setError("")
    setSuccess("")
    startTransition(() => {
      login(data)
        .then((data) => {
          setError(data?.error)
          setSuccess(data?.success)
        })
    })

  }

  return (
    <CardWrapper
      headerLabel="Login"
      headerDesc="Login to start keeping track of your expense."
      backButtonLabel="Don't have an account?"
      backButtonHref="/auth/register"
      showSocial
      orLabel="Or">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-6">
          <div className="space-y-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Email
                  </FormLabel>
                  <FormControl>
                    <Input {...field}
                      disabled={isPending}
                      type="email"
                      placeholder="youremail@domain.com" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Password
                  </FormLabel>
                  <FormControl>
                    <Input {...field}
                      disabled={isPending}
                      type="password"
                      placeholder="********" />
                  </FormControl>
                  <Button size="sm"
                    variant="link"
                    asChild
                    className="px-0 font-normal">
                    <Link href="/auth/reset" >Forgot Password?</Link>
                  </Button>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <FormError message={error || urlError} />
          <FormSuccess message={success} />
          <Button
            disabled={isPending}
            className="w-full mb-4 "
            type="submit">
            {isPending ? <Loader2 className="mr-2 h-6 w-6 animate-spin" /> : "Login"}
          </Button>
        </form>
      </Form>

    </CardWrapper>
  );
}

