import type { Metadata } from "next";
import { Rubik_Glitch, Abel, K2D, Poppins } from "next/font/google";
import "./globals.css";
import AppNavigation from "./components/AppNavigation";

const rubik_glitch = Rubik_Glitch({
  variable: "--font-rubik-glitch",
  subsets: ["latin"],
  weight: "400",
});
const abel = Abel({
  variable: "--font-abel",
  subsets: ["latin"],
  weight: "400",
});
const k2d = K2D({
  variable: "--font-k2d",
  subsets: ["latin"],
  weight: ["400", "100", "200", "300", "500", "600", "700", "800", "800"],
});
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});



export const metadata: Metadata = {
  title: "HEAT — 3D & VFX Explorations by Emerald Kwekowe",

 description:
  "HEAT is a collection of 3D and VFX explorations by Emerald Kwekowe, probing the boundary between reality and digital form through experimental, sometimes imperfect renders driven by curiosity and craft.",

  keywords: [
    "Emerald Kwekowe",
    "Software Engineer",
    "Full-Stack Developer",
    "Forbes Africa Under 30",
    "Systems Architect",
    "Web Development",
    "Mobile Development",
    "Cloud Engineering",
    "Tech Innovation Africa",
    "Senior Developer Portfolio",
    "Frontend Developer"
  ],

  authors: [{ name: "Emerald Kwekowe" }],
  creator: "Emerald Kwekowe",

  openGraph: {
    title: "Emerald Kwekowe - Full-Stack Engineer & Forbes Africa Under 30",
    description:
      "Discover the work of Emerald Kwekowe: a full-stack engineer with 11+ years of coding experience, a retired product designer and 3D artist, and a Forbes Africa Under 30 honoree. Explore his expertise in building world-class software across web, mobile, and cloud.",
    url: "https://heat-vfx.vercel.app",
    siteName: "Emerald Kwekowe",
    images: [
      {
        url: "https://heat-vfx.vercel.app/images/meta-preview.png",
        width: 1200,
        height: 630,
        alt: "Emerald Kwekowe - Full-Stack Engineer & Forbes Africa Under 30",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Emerald Kwekowe - Full-Stack Engineer & Forbes Africa –",
    description:
      "Full-stack engineer with 7+ years of professional experience, 11+ years coding, and a Forbes Africa Under 30 recognition. Building scalable digital experiences across web, mobile, and cloud.",
    images: ["https://heat-vfx.vercel.app/images/meta-preview.png"],
    creator: "@emeraldkwekowe",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${rubik_glitch.variable} ${abel.variable} ${k2d.variable} ${poppins.variable} antialiased`}
      >
        <AppNavigation />
        {children}
      </body>
    </html>
  );
}
