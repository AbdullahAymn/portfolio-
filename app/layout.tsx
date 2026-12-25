import type { Metadata } from "next";
import { JetBrains_Mono, Silkscreen, Space_Grotesk } from "next/font/google";
import { OsProvider } from "@/components/os/OsContext";
import { OsShell } from "@/components/os/OsShell";
import { PROFILE, SITE_URL } from "@/data/profile";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const silkscreen = Silkscreen({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-silkscreen",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PROFILE.name} — ${PROFILE.title}`,
    template: `%s | ${PROFILE.name}`,
  },
  description:
    "Front-End Engineer specializing in React 19, Next.js, TypeScript, federated Micro-Frontends, and scalable UI systems — with extra hands-on ability in React Native mobile apps, Azure DevOps CI/CD, and backend collaboration.",
  keywords: [
    "Abdullah Ayman",
    "Front-End Engineer",
    "Frontend Engineer",
    "React",
    "Next.js",
    "TypeScript",
    "Micro-Frontends",
    "Module Federation",
    "React Native",
    "Expo",
    "Azure DevOps",
    "ERP",
    "Portfolio",
  ],
  authors: [{ name: PROFILE.name }],
  creator: PROFILE.name,
  openGraph: {
    title: `${PROFILE.name} — ${PROFILE.title}`,
    description:
      "Core Front-End Engineering: React 19 & Next.js micro-frontends, shared UI systems, and freelance web apps — plus extra React Native & CI/CD workflow capability.",
    url: SITE_URL,
    siteName: `${PROFILE.name} // ${PROFILE.osName}`,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — ${PROFILE.title}`,
    description:
      "Core Front-End Engineering: React 19 & Next.js micro-frontends, shared UI systems, and freelance web apps — plus extra React Native & CI/CD workflow capability.",
    creator: PROFILE.twitterHandle,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="crt"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} ${silkscreen.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <OsProvider>
          <OsShell>{children}</OsShell>
        </OsProvider>
      </body>
    </html>
  );
}
