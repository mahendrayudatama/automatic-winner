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
import { ResetSchema } from "@/../../schemas"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { FormError } from "@/components/form-error"
import { FormSuccess } from "@/components/form-success"
import { reset } from "@/action/reset"
import { Loader2 } from "lucide-react"

export const ResetForm = () => {
  
  const [isPending, startTransition] = React.useTransition()
  const [error, setError] = React.useState<string | undefined>("")
  const [success, setSuccess] = React.useState<string | undefined>("")

  const form = useForm<z.infer<typeof ResetSchema>>({
    resolver: zodResolver(ResetSchema),
    defaultValues: {
      email: "",
    }
  })


  const onSubmit = (data: z.infer<typeof ResetSchema>) => {
    setError("")
    setSuccess("")

    console.log(data)
    startTransition(() => {
      reset(data)
        .then((data) => {
          setError(data?.error)
          setSuccess(data?.success)
        })
    })

  }

  return (
    <CardWrapper
      headerLabel="Forgot your password?"
      headerDesc="Click the button below to reset your password."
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

