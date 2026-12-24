export function friendlyAuthError(error: { message?: string; status?: number } | null): string {
  const message = error?.message?.toLowerCase() ?? "";
  if (message.includes("invalid login credentials")) {
    return "Email or password is incorrect.";
  }
  if (message.includes("email not confirmed")) {
    return "Please confirm your email address first. Check your inbox for the confirmation link.";
  }
  if (message.includes("user already registered") || message.includes("already been registered")) {
    return "An account with this email already exists. Sign in instead.";
  }
  if (message.includes("password") && (message.includes("6") || message.includes("characters"))) {
    return "Password must be at least 6 characters.";
  }
  if (message.includes("rate limit") || error?.status === 429) {
    return "Too many attempts. Please wait a moment and try again.";
  }
  if (message.includes("invalid email")) {
    return "Enter a valid email address.";
  }
  if (message.includes("provider is not enabled") || message.includes("unsupported provider")) {
    return "This sign-in provider is not enabled yet. Check the Supabase Authentication provider settings.";
  }
  return "Something went wrong with the account request. Please try again.";
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function validateCredentials(email: string, password: string): string | null {
  if (!isValidEmail(email)) return "Enter a valid email address.";
  if (password.length < 6) return "Password must be at least 6 characters.";
  return null;
}
