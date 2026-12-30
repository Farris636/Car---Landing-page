import type { Metadata } from "next";
import "@fontsource-variable/inter/index.css";
import "@fontsource-variable/montserrat/index.css";
import "@fontsource-variable/plus-jakarta-sans/index.css";
import "lenis/dist/lenis.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lamborg — A New Definition of Performance Luxury",
  description: "Explore the Revuelto, Huracán EVO and Aventador Ultimae. Discover the engineering and experiences behind Lamborg.",
  icons: { icon: "/Logo.svg" },
};

export default function Layout({children}: {children: React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}