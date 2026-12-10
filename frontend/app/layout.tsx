import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "@/styles/globals.css";

const playfair = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vamos a La India | Viajes Culturales por India y Nepal",
  description:
    "Operador turístico con sede en Delhi, India. Circuitos culturales en español por el Triángulo de Oro, Varanasi, Rajastán y Nepal.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="antialiased bg-[#FFF9EF] text-[#30213F] font-sans">
        {children}
      </body>
    </html>
  );
}
