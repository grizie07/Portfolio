import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";

export const metadata: Metadata = {
  title: "Brasen Grizelda A — Software Engineering, AI Systems & Data Portfolio",
  description:
    "Personal engineering portfolio of Brasen Grizelda A, final-year B.Tech student in Artificial Intelligence & Data Analytics. Positioned for Software Engineering, AI/ML Engineering, and Data Roles.",
  keywords: [
    "Brasen Grizelda",
    "Software Engineer",
    "AI Engineer",
    "Data Analytics",
    "RAG Systems",
    "ROVER Bike Relocation",
    "RAD-PAL-QOL",
    "Elora-AI",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body className="min-h-screen bg-pastel-white dark:bg-dark-bg text-pastel-ink dark:text-dark-text antialiased selection:bg-pastel-yellow selection:text-pastel-ink">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
