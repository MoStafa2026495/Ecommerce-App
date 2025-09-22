import type { Metadata } from "next";
import { Inter } from 'next/font/google';
import "./globals.css";
import Navbar from "@/componenets/Nav.comps/Navbar";
import BootstrapClient from "@/componenets/BootstrapClient";
import { Providers } from "./Providers";
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './animations.css';

// Using Inter as a reliable alternative to Geist
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  fallback: ['system-ui', 'sans-serif'],
});

export const metadata: Metadata = {
  title: "Ecommerce App",
  description: "This is My Best next app",
  icons: {
    icon: "/favicon.png"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} font-sans antialiased`}>
        <Providers>
          <Navbar/>
          {children}
          <BootstrapClient />
        </Providers>
      </body>
    </html>
  );
}
