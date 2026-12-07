import type { Metadata, Viewport } from "next";
import { site } from "@/lib/data";

// Fonts are self-hosted from npm, so there is no request to Google at build
// time or in the browser. Swap these two imports (and the font-family values
// in globals.css) to change typefaces.
import "@fontsource-variable/bricolage-grotesque/wght.css";
import "@fontsource-variable/literata/wght.css";
import "@fontsource-variable/literata/wght-italic.css";
import "./globals.css";

const description = `${site.role} in ${site.location}. Full-stack web applications, AI-integrated products, and the infrastructure that ships them.`;

export const metadata: Metadata = {
  title: `${site.name} — ${site.role}`,
  description,
  openGraph: {
    title: `${site.name} — ${site.role}`,
    description,
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#edf0ec" },
    { media: "(prefers-color-scheme: dark)", color: "#0e1311" },
  ],
};

// Runs before paint so the saved theme is applied without a flash of the wrong one.
const themeScript = `
(function () {
  try {
    var saved = localStorage.getItem("theme");
    var dark = saved === "dark" || (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches);
    if (dark) document.documentElement.classList.add("dark");
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
