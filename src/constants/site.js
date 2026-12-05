/** Public resume (served from /public). */
export const RESUME_PATH = "/Premitha Chennupati Resume.pdf";

export const RESUME_FILENAME = "Premitha Chennupati Resume.pdf";

export const RESUME_HREF = encodeURI(RESUME_PATH);

/** Set VITE_SITE_URL in .env for production OG tags and sitemap (no trailing slash). */
export const SITE_URL = (import.meta.env.VITE_SITE_URL || "").replace(/\/$/, "");

export function absoluteUrl(path) {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return SITE_URL ? `${SITE_URL}${normalized}` : normalized;
}
export const profiles = {
  github: "https://github.com/premithach",
  linkedin: "https://www.linkedin.com/in/premitha/",
  email: "premithachennupati@gmail.com",
};
