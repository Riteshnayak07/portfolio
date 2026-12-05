import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  title: "Portfolio | Royal Executive Workspace",
  description: "Cinematic personal portfolio and interactive 3D workspace.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#09090B] text-[#F8FAFC]">
        {children}
      </body>
    </html>
  );
}
