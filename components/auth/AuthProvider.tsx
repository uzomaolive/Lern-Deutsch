"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { User } from "@supabase/supabase-js";
import { friendlyAuthError, validateCredentials } from "@/lib/auth/errors";
import {
  getAccountRedirectUrl,
  getSupabaseClient,
  isCloudSyncConfigured,
} from "@/lib/auth/supabase";

export interface AuthResult {
  error?: string;
  message?: string;
}

export interface AuthContextValue {
  configured: boolean;
  loading: boolean;
  user: User | null;
  signIn: (email: string, password: string) => Promise<AuthResult>;
  signUp: (email: string, password: string) => Promise<AuthResult>;
  signInWithGoogle: () => Promise<AuthResult>;
  signOut: () => Promise<AuthResult>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const configured = isCloudSyncConfigured();
  const [loading, setLoading] = useState(configured);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (!configured) return;
    const client = getSupabaseClient();
    if (!client) return;

    let active = true;
    void client.auth
      .getSession()
      .then(({ data }) => {
        if (!active) return;
        setUser(data.session?.user ?? null);
        setLoading(false);
      })
      .catch(() => {
        if (active) setLoading(false);
      });

    const { data } = client.auth.onAuthStateChange((_event, session) => {
      if (!active) return;
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, [configured]);

  const signIn = useCallback(async (email: string, password: string): Promise<AuthResult> => {
    const validation = validateCredentials(email, password);
    if (validation) return { error: validation };
    const client = getSupabaseClient();
    if (!client) return { error: "Cloud sync is not configured in this build." };

    const { error } = await client.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (error) return { error: friendlyAuthError(error) };
    return {};
  }, []);

  const signUp = useCallback(async (email: string, password: string): Promise<AuthResult> => {
    const validation = validateCredentials(email, password);
    if (validation) return { error: validation };
    const client = getSupabaseClient();
    if (!client) return { error: "Cloud sync is not configured in this build." };

    const { data, error } = await client.auth.signUp({
      email: email.trim(),
      password,
      options: { emailRedirectTo: getAccountRedirectUrl() },
    });
    if (error) return { error: friendlyAuthError(error) };
    if (data.user && !data.session) {
      return {
        message:
          "Account created. Check your email for a confirmation link, then sign in.",
      };
    }
    return {};
  }, []);

  const signInWithGoogle = useCallback(async (): Promise<AuthResult> => {
    const client = getSupabaseClient();
    if (!client) return { error: "Cloud sync is not configured in this build." };
    const { error } = await client.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: getAccountRedirectUrl(),
        queryParams: { prompt: "select_account" },
      },
    });
    if (error) return { error: friendlyAuthError(error) };
    return {};
  }, []);

  const signOut = useCallback(async (): Promise<AuthResult> => {
    const client = getSupabaseClient();
    if (!client) return {};
    const { error } = await client.auth.signOut();
    if (error) return { error: friendlyAuthError(error) };
    return {};
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({ configured, loading, user, signIn, signUp, signInWithGoogle, signOut }),
    [configured, loading, user, signIn, signUp, signInWithGoogle, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}

export function useOptionalAuth(): AuthContextValue | null {
  return useContext(AuthContext);
}
