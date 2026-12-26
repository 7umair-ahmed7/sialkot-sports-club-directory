import { Plus_Jakarta_Sans } from "next/font/google";
import { SITE_CONFIG } from "@/lib/constants";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

function getMetadataBase() {
  try {
    return new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000");
  } catch {
    return new URL("http://localhost:3000");
  }
}

export const metadata = {
  metadataBase: getMetadataBase(),
  icons: {
    icon: SITE_CONFIG.logoPath,
    apple: SITE_CONFIG.logoPath,
  },
  title: {
    default: `${SITE_CONFIG.fullTitle} — Discover Clubs & Academies`,
    template: `%s | ${SITE_CONFIG.fullTitle}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "Sialkot sports clubs",
    "cricket academy Sialkot",
    "futsal Sialkot",
    "badminton court Sialkot",
    "tennis club Sialkot",
    "gym Sialkot",
    "sports directory Pakistan",
  ],
  openGraph: {
    type: "website",
    locale: "en_PK",
    siteName: SITE_CONFIG.fullTitle,
    title: `${SITE_CONFIG.fullTitle} — Discover Clubs & Academies`,
    description: SITE_CONFIG.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.fullTitle} — Discover Clubs & Academies`,
    description: SITE_CONFIG.description,
  },
};

const THEME_INIT_SCRIPT = `(function(){try{if(localStorage.getItem("theme")==="dark"){document.documentElement.classList.add("dark")}}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={plusJakarta.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
