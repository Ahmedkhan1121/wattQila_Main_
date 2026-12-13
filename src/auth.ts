import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { getUserByEmail, getUserById } from "@/lib/storage";
import { SESSION_MAX_AGE, verifyPassword } from "@/lib/session";
import { enforceRateLimit } from "@/lib/rateLimit";
import type { User } from "@/types";
import { normalizeEmail, validateEmail } from "@/lib/accountValidation";

export const { handlers, auth, signIn, signOut } = NextAuth({
  // Production deployments must validate Host/X-Forwarded-Host at the ingress.
  // Auth.js needs this trust flag to serve its handlers behind that proxy.
  trustHost: true,
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, request) {
        const attempt = await enforceRateLimit("login", request.headers, 10, 15 * 60 * 1000);
        if (!attempt.allowed) return null;
        const emailInput = typeof credentials.email === "string" ? credentials.email : "";
        const email = normalizeEmail(emailInput);
        const password = typeof credentials.password === "string" ? credentials.password : "";
        if (validateEmail(emailInput) || !password || password.length > 256) return null;

        const record = await getUserByEmail(email);
        if (!record || !(await verifyPassword(password, record.password))) return null;
        return record.user;
      },
    }),
  ],
  pages: {
    signIn: "/account/login",
  },
  session: {
    strategy: "jwt",
    maxAge: SESSION_MAX_AGE,
  },
  callbacks: {
    async jwt({ token, user, trigger }) {
      if (user) {
        token.id = user.id;
        token.name = user.name;
        token.email = user.email;
        token.phone = user.phone;
        token.role = user.role;
        token.createdAt = user.createdAt;
        token.defaultShipping = user.defaultShipping;
      } else if (trigger === "update" && typeof token.id === "string") {
        // Read fresh profile data only when the client requests a session
        // refresh; Proxy and ordinary session reads stay quick and optimistic.
        const currentUser = await getUserById(token.id);
        if (!currentUser) {
          token.id = "";
          token.role = "customer";
        } else {
          token.name = currentUser.name;
          token.email = currentUser.email;
          token.phone = currentUser.phone;
          token.role = currentUser.role;
          token.createdAt = currentUser.createdAt;
          token.defaultShipping = currentUser.defaultShipping;
        }
      }
      return token;
    },
    async session({ session, token }) {
      session.user.id = typeof token.id === "string" ? token.id : "";
      session.user.name = typeof token.name === "string" ? token.name : "";
      session.user.email = typeof token.email === "string" ? token.email : "";
      session.user.phone = typeof token.phone === "string" ? token.phone : "";
      session.user.role = token.role === "admin" ? "admin" : "customer";
      session.user.createdAt = typeof token.createdAt === "string" ? token.createdAt : "";
      session.user.defaultShipping = token.defaultShipping as User["defaultShipping"];
      return session;
    },
  },
});
