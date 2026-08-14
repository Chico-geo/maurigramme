import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { headers } from "next/headers";
import { prisma } from "@/lib/prisma";
import { verifyPassword } from "@/lib/password";
import { loginSchema } from "@/lib/schemas/auth";
import { checkRateLimit } from "@/lib/rate-limit";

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
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 5 * 60 * 1000;

export const { handlers, auth, signIn, signOut } = NextAuth({
  session: { strategy: "jwt" },
  pages: { signIn: "/sign-in" },
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      /**
       * `signInAction`'s own `checkRateLimit` call only guards the form's
       * Server Action — Auth.js also exposes `/api/auth/callback/credentials`
       * directly (security-audit.md), a REST endpoint nothing stops a script
       * from POSTing to without ever going through the form. The actual
       * security boundary is this function: every credentials attempt,
       * however it arrives, passes through `authorize()`, so the rate limit
       * has to live here to mean anything.
       */
      async authorize(credentials) {
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) return null;

        const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
        const emailAllowed = checkRateLimit(
          `signin:email:${parsed.data.email.toLowerCase()}`,
          MAX_ATTEMPTS,
          WINDOW_MS,
        );
        const ipAllowed = checkRateLimit(`signin:ip:${ip}`, MAX_ATTEMPTS * 4, WINDOW_MS);
        if (!emailAllowed || !ipAllowed) return null;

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
