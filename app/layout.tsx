import "./globals.css";
import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Navbar from "./components/nav/navbar";
import Footer from "./components/footer/Footer";
import CartProvider from "@/providers/CartProvider";
import { Toaster } from "react-hot-toast";

export const dynamic = "force-dynamic";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "WeShop Ergonomie — Accessoires de télétravail & confort",
  description:
    "Boutique spécialisée en accessoires ergonomiques pour un poste de télétravail sain, confortable et productif.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className={`${jakarta.className} bg-[#F8F7F4] text-[#18181B]`}>
        <Toaster
          toastOptions={{
            style: {
              background: "#18181B",
              color: "#F8F7F4",
              borderRadius: "12px",
              fontSize: "14px",
            },
          }}
        />
        <CartProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-grow">{children}</main>
            <Footer />
          </div>
        </CartProvider>
      </body>
    </html>
  );
}
