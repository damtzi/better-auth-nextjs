import { ComponentProps, ElementType } from "react";
import { GitHubIcon, DiscordIcon } from "@/components/auth/o-auth-icons";

export const SUPPORTED_OAUTH_PROVIDERS = ["github", "discord"] as const;
export type SupportedOAuthProvider = (typeof SUPPORTED_OAUTH_PROVIDERS)[number];

export const SUPPORTED_OAUTH_PROVIDER_DETAILS: Record<SupportedOAuthProvider, { name: string; Icon: ElementType<ComponentProps<"svg">> }> = {
    github: {
        name: "GitHub",
        Icon: GitHubIcon,
    },
    discord: {
        name: "Discord",
        Icon: DiscordIcon,
    },
};
