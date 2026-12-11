import { fail } from "@/server/api";
import { getCurrentUserRecord } from "@/server/current-user";

/**
 * Site-wide admins are configured with the ADMIN_EMAILS env var
 * (comma-separated). Without it nobody can reach the admin API.
 */
function adminEmails() {
  return (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

export async function isSiteAdmin() {
  const user = await getCurrentUserRecord();
  const email = user?.email?.toLowerCase();
  return Boolean(email && adminEmails().includes(email));
}

/** Returns an error response when the caller is not a site admin, otherwise null. */
export async function requireSiteAdmin() {
  if (await isSiteAdmin()) return null;
  return fail("forbidden", "Admin access required", 403);
}
