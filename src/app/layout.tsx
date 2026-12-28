import type { Metadata } from "next";
import "./globals.css";
import { ToastProvider } from "@/components/ui/toast";

export const metadata: Metadata = {
  title: {
    default: "WorkPilot — Your AI Employees. Working 24/7.",
    template: "%s | WorkPilot",
  },
  description:
    "Automate customer conversations, capture leads, book appointments and grow your business with intelligent AI employees in Hindi and English.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-slate-900 antialiased">
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
