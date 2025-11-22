import type { Metadata } from "next";
import { Ubuntu } from "next/font/google";
import "./globals.css";

const UbuntuFont = Ubuntu({
  weight: '300',
  style: 'normal'
});

export const metadata: Metadata = {
  title: "Fern's Messageboard",
  description: "Stupid test Project",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={UbuntuFont.className}
      >
        {children}
      </body>
    </html>
  );
}
