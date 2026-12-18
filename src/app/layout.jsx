import { Plus_Jakarta_Sans } from "next/font/google";
import { SITE_CONFIG } from "@/lib/constants";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata = {
  title: {
    default: `${SITE_CONFIG.fullTitle} — Discover Clubs & Academies`,
    template: `%s | ${SITE_CONFIG.fullTitle}`,
  },
  description: SITE_CONFIG.description,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={plusJakarta.variable}>
      <body className="min-h-screen flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
