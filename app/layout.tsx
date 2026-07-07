import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cherry Creative Network | Photography • Branding • Web Development",

  description:
    "Cherry Creative Network is a premium creative agency in Hyderabad specializing in Photography, Videography, Branding, Graphic Design, Web Development and Social Media.",

  keywords: [
    "Photography",
    "Videography",
    "Branding",
    "Graphic Design",
    "Web Development",
    "Creative Agency",
    "Hyderabad",
    "Cherry Creative Network",
  ],

  authors: [
    {
      name: "Surabhi Charan",
    },
  ],

  creator: "Surabhi Charan",

  openGraph: {
    title: "Cherry Creative Network",
    description:
      "Creating Stories That Inspire.",
    type: "website",
    locale: "en_IN",
  },

  icons: {
    icon: "/logo/logo.png",
    shortcut: "/logo/logo.png",
    apple: "/logo/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">

      <body>

        {children}

      </body>

    </html>
  );
}