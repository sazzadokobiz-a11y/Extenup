import type { Metadata } from "next";
import "./globals.css";
import { OrderProvider } from "@/providers/OrderProvider";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "Fashion T-Shirts | ব্র্যান্ডেড শার্ট",
  description: "ক্লাসিক স্ট্রাইপ, সলিড, এবং বক্স চেক ডিজাইনের ব্র্যান্ডেড শার্ট",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="bn">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        <OrderProvider>
          {children}
        </OrderProvider>
        <Toaster richColors />
      </body>
    </html>
  );
}
