import type { Role } from "@prisma/client";
import type { DefaultSession } from "next-auth";

/**
 * Auth.js's default `Session.user`/`JWT` carry no app-specific fields.
 * Role lives on the token so every server-side check (`auth()`) can read it
 * without a database round-trip — the trade made in ADR-027.
 */
declare module "next-auth" {
  interface User {
    role: Role;
  }

  interface Session {
    user: {
      id: string;
      role: Role;
    } & DefaultSession["user"];
  }
}

// `next-auth/jwt` only re-exports `@auth/core/jwt` — augmenting the
// re-export doesn't merge with the interface next-auth's own callback types
// actually resolve, which is this one.
declare module "@auth/core/jwt" {
  interface JWT {
    id: string;
    role: Role;
  }
}
