import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { TaskProvider } from "@/context/task-context";
import { ThemeProvider } from "@/context/theme-context";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI Smart Todo",
  description: "A production-ready AI task manager",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // suppressHydrationWarning yahan HTML tag par hona zaroori hai
    <html lang="en" suppressHydrationWarning>
      <body 
        className={inter.className}
        // Is line se extensions (jaise Grammarly ya Dark Reader) 
        // ki wajah se aane wale errors khatam ho jayenge
        suppressHydrationWarning={true}
      >
        <ThemeProvider>
          <TaskProvider>
            {children}
          </TaskProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}