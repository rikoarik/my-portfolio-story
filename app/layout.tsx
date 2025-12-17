import type { Metadata } from "next";
import { Playfair_Display, Inter, Fira_Code } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const firaCode = Fira_Code({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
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
        className={`${playfair.variable} ${inter.variable} ${firaCode.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
