"use client"

import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { BetterAuthActionButton } from "@/components/auth/better-auth-action-button";

export default function Home() {
    const { data: session, isPending: loading } = authClient.useSession();

    if (loading) return <div>Loading...</div>;

    return (
        <div className="max-w-md mx-auto px-4 py-6">
            <div className="text-center space-y-4">
                {session === null ? (
                    <>
                        <h1 className="text-3xl font-bold">Hello there</h1>
                        <Button asChild size="lg">
                            <Link href="/auth/login">Sign In / Sign Up</Link>
                        </Button>

                    </>
                ) : (
                    <>
                        <h1 className="text-3xl font-bold">Welcome {session.user.name}</h1>
                        <BetterAuthActionButton size="lg" variant="destructive" action={() => authClient.signOut()}>
                            Sign Out
                        </BetterAuthActionButton>
                    </>
                )}
            </div>
        </div>
    );
}
