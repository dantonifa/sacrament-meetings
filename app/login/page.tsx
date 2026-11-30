// app/login/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/login-form";

export const metadata: Metadata = {
  title: "Bishopric Sign In",
  description:
    "Sign in to manage Sunday sacrament meeting agendas, hymns, and speaker schedules.",
};

export default function LoginPage() {
  return (
    <main className="flex min-h-[80vh] items-center justify-center px-4">
      <div className="w-full max-w-md rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900">Bishopric Sign In</h1>
        <p className="mt-1 text-sm text-gray-600">
          Sign in to create, edit, or manage sacrament meeting programs.
        </p>

        <LoginForm />

        <div className="mt-6 border-t border-gray-100 pt-4 text-center">
          <Link
            href="/meetings"
            className="text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            &larr; Back to Public Meetings
          </Link>
        </div>
      </div>
    </main>
  );
}
