import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jennifer Liu",
  description: "Personal website of Jennifer Liu",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
  <div className="site-shell">
    <Navbar />
    {children}
  </div>
</body>
    </html>
  );
}

