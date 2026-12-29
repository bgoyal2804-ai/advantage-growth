import { SITE_URL } from "@/lib/site";

export default function sitemap() {
  return [
    { url: `${SITE_URL}/` },
    { url: `${SITE_URL}/ads` },
    { url: `${SITE_URL}/privacy` },
  ];
}
