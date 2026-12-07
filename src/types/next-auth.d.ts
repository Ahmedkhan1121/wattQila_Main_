import type { DefaultSession } from "next-auth";
import type { User as AppUser } from "@/types";

declare module "next-auth" {
  interface User extends AppUser {}

  interface Session {
    user: AppUser & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    role?: AppUser["role"];
    phone?: string;
    createdAt?: string;
    defaultShipping?: AppUser["defaultShipping"];
  }
}
