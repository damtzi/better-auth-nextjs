"use client";

import { ComponentProps } from "react";
import { ActionButton } from "@/components/ui/action-button";

export const BetterAuthActionButton = ({ action, successMessage, ...props }: Omit<ComponentProps<typeof ActionButton>, "action">
    & {
        action: () => Promise<{ error: null | { message?: string } }>;
        successMessage?: string;
    }) => {
    return (
        <ActionButton
            {...props}
            action={async () => {
                const res = await action();

                if (res.error) {
                    return {
                        error: true,
                        message: res.error.message || "An error occurred"
                    }
                } else {
                    return {
                        error: false,
                        message: successMessage
                    }
                }
            }}
        />
    )
}
