import type { Metadata } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/content/site";

const barlow = Barlow({ variable: "--font-barlow", subsets: ["latin"], weight: ["400", "500", "600"] });
const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["500", "600"],
});

const description =
  "Asilbek Otajonov (Asedu) builds and ships real products: PrepNova, Shaxmat Polvon, Asha Market and Reja.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Asilbek Otajonov (Asedu), developer", template: "%s" },
  description,
  openGraph: {
    type: "website",
    url: "/",
    title: "Asilbek Otajonov (Asedu), developer",
    description,
  },
};

/** Applies the saved theme before paint so there is no flash. */
const themeScript = `try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${barlow.variable} ${barlowCondensed.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
