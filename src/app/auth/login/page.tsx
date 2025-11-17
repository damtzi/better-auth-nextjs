import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SignInTab } from "@/components/auth/sign-in-tab";
import { SignUpTab } from "@/components/auth/sign-up-tab";

export default function LoginPage() {
    return (
        <Tabs defaultValue="signing" className="mx-auto w-full px-4 py-6">
            <TabsList>
                <TabsTrigger value="signin">Sign In</TabsTrigger>
                <TabsTrigger value="signup">Sign Up</TabsTrigger>
            </TabsList>

            <TabsContent value="signin">
                <Card>
                    <CardHeader>
                        <CardTitle>Sign In</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <SignInTab />
                    </CardContent>
                </Card>
            </TabsContent>

            <TabsContent value="signup">
                <Card>
                    <CardHeader>
                        <CardTitle>Sign Up</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <SignUpTab />
                    </CardContent>
                </Card>
            </TabsContent>

        </Tabs>
    );
}
