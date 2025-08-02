import type { Metadata } from "next";
import "./globals.css";
import NavBar from "@/components/navbar/navbar";

export const metadata: Metadata = {
  title: "FocusBlok",
  description: "Study smart in short, powerful blocks 🚀",
  icons: {
    icon: "/favicon.ico",
  },
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode; }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <NavBar />
        {children}
      </body>
    </html>
  );
}
