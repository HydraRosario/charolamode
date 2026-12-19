import type { Metadata } from "next";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "CHAROLAMODE — Moda de autor",
  description:
    "Moda de autor y confección a medida. Colecciones de autor Galáctica, Kaótica y Ágata. Confección a medida con cita previa.",
  openGraph: {
    title: "CHAROLAMODE — Moda de autor",
    description:
      "Piezas irrepetibles diseñadas y confeccionadas a medida en el taller.",
    locale: "es_AR",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={"h-full antialiased"}
    >
      <body className="min-h-full flex flex-col bg-[#F7F4EF] text-[#1C1817]">
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}





