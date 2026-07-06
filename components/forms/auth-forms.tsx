"use client";

import Link from "next/link";
import { useFormState } from "react-dom";
import { loginAction, registerAction } from "@/server/actions/auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type ActionState = { error?: Record<string, string[] | undefined> } | undefined;

async function loginFormAction(_prevState: ActionState, formData: FormData) {
  return loginAction(formData);
}

async function registerFormAction(_prevState: ActionState, formData: FormData) {
  return registerAction(formData);
}

function FormErrors({ error }: { error?: Record<string, string[] | undefined> }) {
  if (!error) return null;
  const messages = Object.values(error).flat().filter(Boolean);
  if (messages.length === 0) return null;
  return (
    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
      {messages.map((msg) => (
        <p key={msg}>{msg}</p>
      ))}
    </div>
  );
}

export function LoginForm() {
  const [state, formAction] = useFormState(loginFormAction, undefined);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Log in</CardTitle>
        <CardDescription>Enter your email and password to continue</CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-4">
          <FormErrors error={state?.error} />
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" placeholder="you@example.com" required autoComplete="email" />
          </div>
          <div>
            <Label htmlFor="password">Password</Label>
            <Input id="password" name="password" type="password" required autoComplete="current-password" />
          </div>
          <Button type="submit" className="w-full">
            Log in
          </Button>
        </form>
        <p className="mt-6 text-center text-sm text-pa-text-sec">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="font-medium text-pa-accent hover:underline">
            Create one
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}

export function RegisterForm() {
  const [state, formAction] = useFormState(registerFormAction, undefined);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Sign up</CardTitle>
        <CardDescription>Get started with a free account</CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-4">
          <FormErrors error={state?.error} />
          <div>
            <Label htmlFor="full_name">Full name</Label>
            <Input id="full_name" name="full_name" placeholder="Jane Smith" required autoComplete="name" />
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" placeholder="you@example.com" required autoComplete="email" />
          </div>
          <div>
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="new-password"
              minLength={8}
            />
            <p className="mt-1 text-xs text-pa-muted">At least 8 characters</p>
          </div>
          <Button type="submit" className="w-full">
            Create account
          </Button>
        </form>
        <p className="mt-6 text-center text-sm text-pa-text-sec">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-pa-accent hover:underline">
            Log in
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}
