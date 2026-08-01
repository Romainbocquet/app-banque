import Link from "next/link";
import { Suspense } from "react";

import { AuthForm } from "@/components/auth/auth-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SignupPage() {
  return (
    <main className="grid min-h-screen place-items-center px-5 py-10">
      <Card className="w-full max-w-md">
        <CardHeader>
          <p className="text-sm font-medium text-muted-foreground">Mon Budget</p>
          <CardTitle className="text-2xl">Creer un compte</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <Suspense>
            <AuthForm mode="signup" />
          </Suspense>
          <p className="text-center text-sm text-muted-foreground">
            Deja inscrit ?{" "}
            <Link className="font-medium text-primary" href="/login">
              Se connecter
            </Link>
          </p>
        </CardContent>
      </Card>
    </main>
  );
}
