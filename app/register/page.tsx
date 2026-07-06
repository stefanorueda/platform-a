import Link from "next/link";
import { RegisterForm } from "@/components/forms/auth-forms";

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-pa-bg px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-pa-accent text-sm font-bold text-pa-accent-fg">
              PA
            </div>
          </Link>
          <h1 className="mt-4 text-2xl font-bold text-pa-text">Create your account</h1>
          <p className="mt-2 text-sm text-pa-text-sec">Join homeowners, contractors, and suppliers on Platform A</p>
        </div>
        <RegisterForm />
      </div>
    </div>
  );
}
