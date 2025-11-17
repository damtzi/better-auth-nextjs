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

const signUpSchema = z.object({
    name: z.string().min(1),
    email: z.email().min(1),
    password: z.string().min(8)
});

type SignUpForm = z.infer<typeof signUpSchema>;

export const SignUpTab = () => {
    const router = useRouter();
    const form = useForm<SignUpForm>({
        resolver: zodResolver(signUpSchema),
        defaultValues: {
            name: "",
            email: "",
            password: ""
        }
    });

    const { isSubmitting } = form.formState;

    const handleSignUp = async (data: SignUpForm) => {
        // Server action example
        // auth.api.signUpEmail({
        //     headers: await headers(),
        //     body: {
        //         name: data.name,
        //         email: data.email,
        //         password: data.password
        //     }
        // });
        await authClient.signUp.email({
            ...data, callbackURL: "/"
        }, {
            onError: (error) => {
                toast.error(error.error.message || "An error occurred when signing up")
            },
            onSuccess: () => {
                router.push("/");
            }
        })
    };

    return (
        <Form {...form}>
            <form className="space-y-4" onSubmit={form.handleSubmit(handleSignUp)}>
                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Name</FormLabel>
                            <FormControl>
                                <Input type="text" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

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
                        Sign Up
                    </LoadingSwap>
                </Button>
            </form>
        </Form>
    )
};
