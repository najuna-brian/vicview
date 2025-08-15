import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingApplyButton from "@/components/FloatingApplyButton";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    template: "%s | Vic View Nursery & Primary School",
    default: "Vic View Nursery & Primary School - Excellence in Education",
  },
  description:
    "Vic View Nursery & Primary School Mpumudde - Nurturing young minds for a brighter tomorrow. Quality education since 1995. A cock was once an egg.",
  keywords: ["school", "education", "nursery", "primary", "Jinja", "Uganda", "Vic View"],
  authors: [{ name: "Vic View School" }],
  openGraph: {
    title: "Vic View Nursery & Primary School",
    description: "Excellence in Education - Nurturing young minds for a brighter tomorrow",
    url: "https://vicview.ac.ug",
    siteName: "Vic View School",
    locale: "en_UG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vic View Nursery & Primary School",
    description: "Excellence in Education - Nurturing young minds for a brighter tomorrow",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <FloatingApplyButton />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
