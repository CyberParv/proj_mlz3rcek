import "./globals.css";
import { Space_Grotesk, Inter } from "next/font/google";
import NavbarSticky from "@/components/NavbarSticky";
import FooterMultiColumn from "@/components/FooterMultiColumn";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="bg-black text-white">
        <NavbarSticky
          logo="Lumen Collective"
          navItems={[
            { label: "Work", href: "/portfolio" },
            { label: "About", href: "/about" },
            { label: "Services", href: "/#services" },
            { label: "Contact", href: "/contact" },
          ]}
          ctaLabel="Start a Project"
          ctaHref="/contact"
        />
        <main className="min-h-screen">{children}</main>
        <FooterMultiColumn
          brand="Lumen Collective"
          description="Fine art and commercial photography studio based in Los Angeles and New York."
          columns={[
            {
              title: "Studio",
              links: [
                { label: "Portfolio", href: "/portfolio" },
                { label: "About", href: "/about" },
                { label: "Contact", href: "/contact" },
              ],
            },
            {
              title: "Services",
              links: [
                { label: "Editorial & Fashion", href: "/#services" },
                { label: "Commercial", href: "/#services" },
                { label: "Fine Art", href: "/#services" },
                { label: "Portraits", href: "/#services" },
              ],
            },
            {
              title: "Legal",
              links: [
                { label: "Privacy Policy", href: "/privacy" },
                { label: "Terms of Service", href: "/terms" },
              ],
            },
          ]}
          copyright="© 2024 Lumen Collective. All rights reserved."
        />
      </body>
    </html>
  );
}
