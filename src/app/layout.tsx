import type { Metadata } from "next";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Atelier — Alta Costura de Autor",
  description:
    "Atelier de alta costura y moda creativa . Colecciones de autor Galáctica, Kaótica y Ágata. Confección a medida con cita previa.",
  openGraph: {
    title: "Atelier — Alta Costura de Autor",
    description:
      "Piezas irrepetibles diseñadas y confeccionadas a medida en el atelier.",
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




