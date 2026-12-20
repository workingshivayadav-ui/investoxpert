import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "InvestoXpert | India's #1 Real Estate Partner",
  description:
    "Trusted by 10,000+ property buyers. Discover verified Grade-A residential and commercial properties across Gurgaon, Noida, Pune, Mumbai, Bangalore, and Dubai.",
  keywords: [
    "InvestoXpert",
    "Real Estate India",
    "Property Investment",
    "Gurgaon",
    "Noida",
    "Mumbai",
    "Pune",
    "Bangalore",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${poppins.variable} antialiased`}>
      <body className="min-h-screen bg-white text-[#111111] font-sans selection:bg-[#E51A4B] selection:text-white">
        {children}
      </body>
    </html>
  );
}
