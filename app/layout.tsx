import type { Metadata } from "next";
import { Tenor_Sans, Inter, Caveat } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/contexts/ThemeContext";
import ThemeSwitcher from "@/components/ui/ThemeSwitcher";

const tenorSans = Tenor_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: "400",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const caveat = Caveat({
  variable: "--font-accent",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Riko Arik | Mobile Engineer",
  description: "Mobile Engineer building production-ready apps. Expert in Kotlin, React Native, Flutter, and Clean Architecture.",
  keywords: ["Mobile Engineer", "React Native", "Flutter", "Kotlin", "Android", "iOS", "Clean Architecture"],
  openGraph: {
    title: "Riko Arik | Mobile Engineer",
    description: "Mobile Engineer building production-ready apps",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${tenorSans.variable} ${inter.variable} ${caveat.variable} antialiased`}
      >
        <ThemeProvider>
        {children}
          <ThemeSwitcher />
        </ThemeProvider>
      </body>
    </html>
  );
}
