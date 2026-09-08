import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./theme-provider";
import ToggleTheme from "@/components/toggleTheme";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    // layout
    default:"RedBlog Detfault title",
    template:"RedBlog | %s",
    // page
    absolute:""
  },
  description: "A simple blog built with Next.js and Tailwind CSS",
  keywords: ["blog", "next.js", "tailwind css", "react"],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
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
