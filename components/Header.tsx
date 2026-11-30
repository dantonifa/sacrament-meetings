"use client";

import Link from "next/link";
import NavLinks from "./NavLinks";
import { SignOutButton } from "./sign-out-button";

type HeaderProps = {
  isAuthenticated?: boolean;
};

export default function Header({ isAuthenticated = false }: HeaderProps) {
  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <header className="bg-blue-900 text-white shadow-md">
      <div className="max-w-4xl mx-auto px-4 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h1 className="text-xl font-bold tracking-tight">
            Sacrament Meeting Planner
          </h1>
          {currentDate && (
            <p className="text-xs text-blue-200">{currentDate}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <NavLinks />
          {isAuthenticated ? (
            <SignOutButton />
          ) : (
            <Link
              href="/login"
              className="rounded-md bg-blue-800 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
