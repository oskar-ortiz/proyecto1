import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: 'Events - Discover Amazing Experiences',
  description: 'Explore upcoming events and cultural experiences. Mark your calendar and join us for unforgettable moments.',
  keywords: 'events, bergern, festivals, experiences',
  authors: [{ name: 'Oskar Ortiz' }],
  openGraph: {
    title: 'Events - Discover Amazing Experiences',
    description: 'Explore upcoming events and cultural experiences.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
