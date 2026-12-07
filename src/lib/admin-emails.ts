/**
 * Who may use the admin panel. Edge-safe (used by middleware).
 * Override on Vercel with ADMIN_EMAILS="a@x.com,b@y.com".
 */
const DEFAULT_ADMINS = "info@maresalendustri.com,kmirza@maresalendustri.com";

export function adminEmails(): string[] {
  return (process.env.ADMIN_EMAILS || DEFAULT_ADMINS)
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

export function isAdminEmail(email?: string | null): boolean {
  return !!email && adminEmails().includes(email.toLowerCase());
}
