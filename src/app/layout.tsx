import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/material-symbols-outlined";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import MotionProvider from "@/components/MotionProvider";

export const metadata: Metadata = {
  title: "WATTQILA | Clean High-Performance Power Systems",
  description:
    "Engineered architectural portable clean energy systems, smart power storage, and advanced off-grid resilience designed for home, work, and high-demand environments.",
  keywords: [
    "portable power station",
    "solar generator Pakistan",
    "home backup power",
    "LiFePO4 power station",
    "load shedding backup",
    "WATTQILA",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="scroll-smooth"
      data-scroll-behavior="smooth"
    >
      <body className="font-sans antialiased bg-background text-on-surface min-h-screen flex flex-col">
        <AuthProvider>
          <CartProvider>
            <MotionProvider>
              <Navbar />
              <div data-app-content className="flex-1 pt-20">
                {children}
              </div>
              <Footer />
              <CartDrawer />
            </MotionProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
