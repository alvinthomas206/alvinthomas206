import type { Metadata } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alvin Thomas | Full-Stack Developer",
  description: "Portfolio of Alvin Thomas, a full-stack developer, Computer Science Engineering student, and NCC Naval Cadet from Kerala, India.",
  openGraph: {
    type: "website",
    title: "Alvin Thomas | Full-Stack Developer",
    description: "Software projects, achievements, and photography by Alvin Thomas.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
