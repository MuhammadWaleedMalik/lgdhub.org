import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { AuthProvider } from "@/context/AuthContext";
import { Toaster } from "react-hot-toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LgdHub | Global Lab Grown Diamond B2B Marketplace",
  description: "LgdHub is the leading global B2B digital marketplace for the lab-grown diamond industry. Trade CVD & HPHT diamonds with verified merchants commission-free.",
  keywords: "lab grown diamonds, B2B diamond market, CVD diamonds, HPHT diamonds, wholesale diamonds, diamond traders, LgdHub, lgd trade",
  openGraph: {
    title: "LgdHub | Global Lab Grown Diamond B2B Marketplace",
    description: "Trade CVD & HPHT diamonds with verified merchants worldwide on the premier commission-free B2B diamond platform.",
    url: "https://lgdhub.com",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col bg-white font-sans text-gray-900 antialiased">
        <AuthProvider>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3000,
              style: {
                background: '#1a1a1a',
                color: '#fff',
                borderRadius: '12px',
                fontSize: '14px',
                fontWeight: '600',
                border: '1px solid rgba(255,255,255,0.1)',
              },
              success: {
                iconTheme: {
                  primary: '#08543B',
                  secondary: '#fff',
                },
              },
              error: {
                iconTheme: {
                  primary: '#ef4444',
                  secondary: '#fff',
                },
              },
            }}
          />
          <Header />
          <main className="flex-1 bg-white">
            {children}
          </main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
