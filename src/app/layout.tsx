import type { Metadata } from "next";
import type { ReactNode } from "react";

import { CounterProvider } from "@/contex/CounterContex";
import { ThemeProvider } from "@/contex/ThemeContext";
import { AuthProvider } from "@/contex/AuthContex";

import Header from "@/components/Header";

import "./globals.css";

export const metadata: Metadata = {
  title: "React Context Tutorial",
  description: "Learning React Context",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          <AuthProvider>
            <CounterProvider>
            <div
              className="min-h-screen
                         bg-gray-50 text-gray-900
                         dark:bg-gray-950 dark:text-white"
            >
              <Header />

              {children}
            </div>
          </CounterProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}