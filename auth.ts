// auth.ts
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";
import bcrypt from "bcryptjs";
import { authConfig } from "./auth.config";

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      async authorize(credentials) {
        const parsed = z
          .object({
            email: z.string().email(),
            password: z.string().min(6),
          })
          .safeParse(credentials);

        if (!parsed.success) return null;

        const { email, password } = parsed.data;
        const adminEmail = process.env.ADMIN_EMAIL;
        const adminPasswordHash = process.env.ADMIN_PASSWORD_HASH;

        if (adminEmail && adminPasswordHash && email === adminEmail) {
          const passwordsMatch = await bcrypt.compare(
            password,
            adminPasswordHash,
          );
          if (passwordsMatch) {
            return {
              id: "bishopric-admin",
              name: "Bishopric Admin",
              email: adminEmail,
            };
          }
        }

        return null;
      },
    }),
  ],
});
