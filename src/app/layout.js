import "./globals.css";
import { SITE_URL } from "@/lib/site";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "AdVantage Growth | Meta & Google Ads Agency",
  description:
    "AdVantage Growth is a paid advertising agency running Meta and Google Ads for service-based businesses and growing brands.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}