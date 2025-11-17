"use client"

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "../ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { LoadingSwap } from "@/components/ui/loading-swap";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

const signInSchema = z.object({
    email: z.email().min(1),
    password: z.string().min(8)
});

type SignInForm = z.infer<typeof signInSchema>;

export const SignInTab = () => {
    const router = useRouter();
    const form = useForm<SignInForm>({
        resolver: zodResolver(signInSchema),
        defaultValues: {
            email: "",
            password: ""
        }
    });

    const { isSubmitting } = form.formState;

    const handleSignIn = async (data: SignInForm) => {
        // Server action example
        // auth.api.signInEmail({
        //     headers: await headers(),
        //     body: {
        //         email: data.email,
        //         password: data.password
        //     }
        // });
        await authClient.signIn.email({
            ...data, callbackURL: "/"
        }, {
            onError: (error) => {
                toast.error(error.error.message || "An error occurred when signing in")
            },
            onSuccess: () => {
                router.push("/");
            }
        })
    };

    return (
        <Form {...form}>
            <form className="space-y-4" onSubmit={form.handleSubmit(handleSignIn)}>
                <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                                <Input type="email" {...field} />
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
                            <FormLabel>Password</FormLabel>
                            <FormControl>
                                <PasswordInput {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <Button type="submit" className="w-full" disabled={isSubmitting}>
                    <LoadingSwap isLoading={isSubmitting}>
                        Sign In
                    </LoadingSwap>
                </Button>
            </form>
        </Form>
    )
};
