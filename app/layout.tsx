import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import Providers from "./providers";
import Image from "next/image";
import Logo from "@/assets/Logo/Logo.png";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const soehneBuch = localFont({
  src: "../assets/Fonts/Test web fonts (WOFF2)/test-soehne-buch.woff2",
  variable: "--font-soehne-buch",
});

const soehneDreiviertelfett = localFont({
  src: "../assets/Fonts/Test web fonts (WOFF2)/test-soehne-dreiviertelfett.woff2",
  variable: "--font-soehne-dreiviertelfett",
});

const soehneKraftig = localFont({
  src: "../assets/Fonts/Test web fonts (WOFF2)/test-soehne-kraftig.woff2",
  variable: "--font-soehne-kraftig",
});

export const metadata: Metadata = {
  title: "Alkye Assessment",
  description: "Next.js assessment app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${soehneBuch.variable} ${soehneDreiviertelfett.variable} ${soehneKraftig.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F4F4F4]">
        <div className="flex flex-col gap-10 bg-[#F4F4F4] py-10">
          <Image
            src={Logo}
            alt="Logo"
            width={127}
            height={60}
            className="mx-auto"
          />
          <div className="flex flex-col items-center justify-center font-bold py-10">
            <p className="text-center text-black  text-[54px] sm:text-[70px] md:text-[90px] leading-[60px] md:leading-[100px] font-soehne-dreiviertelfett">alkye</p>
            <p className="text-center font-normal  text-[#6D6D6D] text-[18px] sm:text-[24px] leading-[40px] font-soehne-buch">
              The easiest test you will ever do
            </p>
          </div>
        </div>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
