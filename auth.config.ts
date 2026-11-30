// auth.config.ts
import type { NextAuthConfig } from "next-auth";

export const authConfig = {
  pages: {
    signIn: "/login",
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const pathname = nextUrl.pathname;

      const isProtectedRoute =
        pathname.startsWith("/meetings/new") ||
        (pathname.startsWith("/meetings/") && pathname.endsWith("/edit"));

      if (isProtectedRoute) {
        if (isLoggedIn) return true;
        return false; // Redirects unauthenticated users to /login
      }

      if (isLoggedIn && pathname === "/login") {
        return Response.redirect(new URL("/meetings", nextUrl));
      }

      return true;
    },
  },
  providers: [],
} satisfies NextAuthConfig;
