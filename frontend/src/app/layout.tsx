import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";

export const metadata: Metadata = {
  title: "Belle Hair | Luxury Hair Salon & Styling",
  description: "Reveal your natural radiance at Belle Hair. Book premium haircuts, custom colorings, treatments, and styling sessions in a luxury aesthetic.",
  keywords: "salon management, hair styling, luxury salon, hair salon, haircut, hair coloring, balayage, bridal styling, Belle Hair",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-black text-white min-h-screen">
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
