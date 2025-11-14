import { Button } from "@/src/components/ui/button";
import Link from "next/link";

export default function Home() {
    return (
        <div className="max-w-md mx-auto p-4">
            <div className="text-center space-y-4">
                <h1 className="text-3xl font-bold">Hello there</h1>
                <Button asChild size="lg">
                    <Link href="/auth/login">Sign In / Sign Up</Link>
                </Button>
            </div>
        </div>
    );
}
