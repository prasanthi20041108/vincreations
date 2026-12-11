import type { Metadata } from "next";
import type { ReactNode } from "react";
import ScrollExperience from "@/components/animations/ScrollExperience";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import "./globals.css";

export const metadata: Metadata = {
  title: "VIN CREATIONS — Where Every Dream Gets a Stage",
  description:
    "Connecting stars, emerging talent, entrepreneurs and growing brands on one powerful platform.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <ScrollExperience />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
