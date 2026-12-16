import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Saira_Semi_Condensed } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionPrimitives";
import { PORTFOLIO_DATA } from "@/data/portfolio";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const sairaCondensed = Saira_Semi_Condensed({
  variable: "--font-saira-condensed",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${PORTFOLIO_DATA.identity.name} — ${PORTFOLIO_DATA.identity.title}`,
  description:
    "Full-Stack Software Engineer building complete web products with Next.js, TypeScript, Node.js, PostgreSQL, and Docker.",
  keywords: [
    "Full-Stack Software Engineer",
    "Next.js",
    "TypeScript",
    "React",
    "Node.js",
    "PostgreSQL",
    "Prisma",
    "Portfolio",
  ],
  authors: [{ name: PORTFOLIO_DATA.identity.name }],
  openGraph: {
    title: `${PORTFOLIO_DATA.identity.name} — ${PORTFOLIO_DATA.identity.title}`,
    description:
      "Full-Stack Software Engineer specializing in frontend engineering, backend architecture, database design, and production delivery.",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0c0c0f",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sairaCondensed.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-white text-[#0c0407] selection:bg-[#0c0407] selection:text-white">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
