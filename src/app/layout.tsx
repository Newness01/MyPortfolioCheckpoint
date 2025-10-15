import type { Metadata } from "next";

import '../styles/globals.css'

import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import BackToTop from "./Components/BackToTop";

export const metadata: Metadata = {
  title: "Abosede Soyinka — Frontend Developer",
  description: "Portfolio of Abosede Soyinka",
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <BackToTop/>
      </body>
    </html>
  );
}

