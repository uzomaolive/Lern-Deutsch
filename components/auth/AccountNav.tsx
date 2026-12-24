"use client";

import Link from "next/link";
import { useAuth } from "@/components/auth/AuthProvider";

export function AccountNav() {
  const { loading, user } = useAuth();
  const label = loading ? "Account" : user ? "Account" : "Sign in";
  return (
    <Link
      href="/account"
      title={user?.email ? `Signed in as ${user.email}` : "Sign in and cloud sync"}
      className="text-sm font-medium text-amber-700 hover:text-amber-900"
    >
      {label}
    </Link>
  );
}
