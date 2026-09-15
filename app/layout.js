import { Geist, Fraunces } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./theme-provider";
import ToggleTheme from "@/components/toggleTheme";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    // layout
    default: "RedBlog - A modern reading journal",
    template: "RedBlog | %s",
  },
  description: "A simple blog built with Next.js and Tailwind CSS",
  keywords: ["blog", "next.js", "tailwind css", "react"],
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "red",
};

export default function RootLayout({ children }) {

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${fraunces.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <ToggleTheme />
        </ThemeProvider>
      </body>
    </html>
  );
}
