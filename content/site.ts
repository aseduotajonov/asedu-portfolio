/** Public address of the site. Set NEXT_PUBLIC_SITE_URL once the final Vercel name is chosen. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://asedu.vercel.app").replace(/\/$/, "");
