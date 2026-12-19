"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, Loader2, AlertCircle, LogOut, ArrowLeft } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function AdminLoginForm({
  nextPath = "/admin",
  supabaseConfigured = true,
  unauthorizedEmail = "",
}) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  async function handleSignIn(e) {
    e.preventDefault();
    if (!supabaseConfigured) return;

    setError("");
    setLoading(true);

    try {
      const supabase = createClient();
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (signInError) {
        setError(signInError.message || "Invalid email or password.");
        setLoading(false);
        return;
      }

      const safeNext =
        nextPath && nextPath.startsWith("/admin") && nextPath !== "/admin/login"
          ? nextPath
          : "/admin";

      router.push(safeNext);
      router.refresh();
    } catch {
      setError("Unable to sign in right now. Please try again.");
      setLoading(false);
    }
  }

  async function handleSignOut() {
    setSigningOut(true);
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
      router.refresh();
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <Card className="w-full max-w-md border-border shadow-md">
      <CardHeader className="space-y-3 pb-4 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-accent text-primary">
          <Lock className="h-6 w-6" />
        </div>
        <div className="space-y-1">
          <CardTitle className="text-2xl font-extrabold text-secondary">
            Admin Portal Sign In
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Sign in with an authorized administrator account to moderate club submissions.
          </p>
        </div>
      </CardHeader>

      <CardContent className="space-y-5">
        {!supabaseConfigured && (
          <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <p>
              Supabase credentials are not configured yet. Add{" "}
              <code className="rounded bg-amber-100 px-1">NEXT_PUBLIC_SUPABASE_URL</code>{" "}
              and{" "}
              <code className="rounded bg-amber-100 px-1">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>{" "}
              to enable admin sign-in.
            </p>
          </div>
        )}

        {unauthorizedEmail && (
          <div
            role="alert"
            className="space-y-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
              <div>
                <p className="font-semibold">Administrator Access Required</p>
                <p className="mt-0.5 text-xs text-rose-800">
                  Signed in as <strong>{unauthorizedEmail}</strong>, which is not listed
                  in the <code className="rounded bg-rose-100 px-1">AdminUser</code> table.
                </p>
              </div>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleSignOut}
              disabled={signingOut}
              className="w-full border-rose-200 bg-white text-rose-800 hover:bg-rose-100"
            >
              {signingOut ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <LogOut className="h-3.5 w-3.5" />
              )}
              Sign Out &amp; Switch Account
            </Button>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-900"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSignIn} className="space-y-4">
          <div>
            <Label htmlFor="admin-email" required>
              Admin Email
            </Label>
            <Input
              id="admin-email"
              type="email"
              autoComplete="email"
              required
              placeholder="admin@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={!supabaseConfigured || loading}
              className="mt-1.5"
            />
          </div>

          <div>
            <Label htmlFor="admin-password" required>
              Password
            </Label>
            <Input
              id="admin-password"
              type="password"
              autoComplete="current-password"
              required
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={!supabaseConfigured || loading}
              className="mt-1.5"
            />
          </div>

          <Button
            type="submit"
            size="lg"
            disabled={!supabaseConfigured || loading}
            className="w-full"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Signing In...
              </>
            ) : (
              "Sign In to Dashboard"
            )}
          </Button>
        </form>

        <div className="border-t border-border pt-4 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-secondary"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Public Directory
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
