import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hold On — Check Calls & Messages Safely",
  description:
    "A simple, easy-to-read helper to pause and check suspicious calls, WhatsApp messages, SMS, or payment requests before you reply or pay.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white font-sans text-[#0B1220]">
        {children}
      </body>
    </html>
  );
}
