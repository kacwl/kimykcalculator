import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Daily Operating System",
  description: "Calorie tracking, discipline, grooming, movement, and mental steadiness in one view.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
