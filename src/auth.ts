import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma";
import { verifyPassword } from "@/lib/password";
import { loginSchema } from "@/lib/schemas/auth";

/**
 * JWT sessions, no adapter (ADR-027) — there are no OAuth providers to
 * support, so a signed, server-verified token is enough, and it avoids the
 * `Session`/`Account`/`VerificationToken` tables entirely.
 *
 * `pages.signIn` is intentionally unprefixed: Auth.js has no per-request
 * locale hook here, so a redirect to `/sign-in` lands back through
 * `src/proxy.ts`'s own locale routing, which adds the prefix — one extra
 * hop, correct in all three locales without duplicating that logic.
 */
export const { handlers, auth, signIn, signOut } = NextAuth({
  session: { strategy: "jwt" },
  pages: { signIn: "/sign-in" },
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) return null;

        const user = await prisma.user.findUnique({
          where: { email: parsed.data.email },
        });
        if (!user) return null;

        const valid = await verifyPassword(parsed.data.password, user.passwordHash);
        if (!valid) return null;

        return { id: user.id, name: user.name, email: user.email, role: user.role };
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      // `user.id` is optional on Auth.js's base `User` type (some providers
      // never set it); the Credentials `authorize` above always does.
      if (user?.id) {
        token.id = user.id;
        token.role = user.role;
      }
      return token;
    },
    session({ session, token }) {
      session.user.id = token.id;
      session.user.role = token.role;
      return session;
    },
  },
});
