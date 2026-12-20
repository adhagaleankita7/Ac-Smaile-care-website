import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "AC Smiles Dental Care | Thoughtful Dentistry in Nagpur",
  description:
    "Personalised dental care for children and adults in Manish Nagar, Nagpur. Meet Dr. Anuja Chanekar and request an appointment at AC Smiles Dental Care.",
  metadataBase: new URL("https://www.acsmiles.in"),
  openGraph: {
    title: "AC Smiles Dental Care | Thoughtful Dentistry in Nagpur",
    description:
      "A considered approach to dental care for children and adults in Manish Nagar, Nagpur.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
