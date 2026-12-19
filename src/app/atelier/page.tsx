import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { ATELIER_IMAGES, buildWhatsAppUrl } from "@/data/collections";

const PILLARS = [
  {
    num: "01",
    title: "Moldería de Autor",
    text: "Cada patrón se traza desde cero según tus proporciones reales, respetando la postura, la caída y el movimiento.",
  },
  {
    num: "02",
    title: "Textiles Nobles",
    text: "Sedas naturales, crepés italianos, tules bordados y organzas seleccionadas pieza por pieza para cada vestido.",
  },
  {
    num: "03",
    title: "Pruebas Privadas",
    text: "Un proceso íntimo de tres encuentros en taller para ajustar cada costura hasta alcanzar la perfección.",
  },
];

export default function AtelierPage() {
  const whatsappUrl = buildWhatsAppUrl(
    "Hola, me gustaría conocer el atelier y coordinar un turno privado para diseñar un vestido a medida."
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4EF] text-[#1C1817]">
      <Navbar />

      <main className="flex-1 pt-36 pb-24 px-6 md:px-12 max-w-7xl mx-auto w-full space-y-24">
        {/* Encabezado */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end border-b border-[#E3DCD2] pb-16">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#9B7E52]">
              Maison &amp; Oficio
            </p>
            <h1 className="font-serif text-5xl sm:text-6xl font-light leading-tight">
              El <span className="italic text-[#8C6D46]">atelier</span>
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm font-light text-[#6D655C] leading-relaxed">
              Un salón íntimo dedicado a la alta costura de autor, donde cada
              vestido nace del diálogo personal, el trazo artesanal y la
              selección de textiles irrepetibles.
            </p>
          </div>
        </Reveal>

        {/* Galería Editorial del Atelier (fotos curadas 100% coherentes) */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <Reveal className="md:col-span-7 space-y-4">
            <div className="relative aspect-[4/3] overflow-hidden bg-[#EFEAE1] border border-[#E3DCD2]">
              <Image
                src={ATELIER_IMAGES.atelierSalon}
                alt="Salón y showroom privado de alta costura"
                fill
                sizes="(max-width: 768px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#6D655C]">
              01 — Salón privado de pruebas y exhibición de piezas
            </p>
          </Reveal>

          <Reveal delay={0.12} className="md:col-span-5 md:mt-16 space-y-4">
            <div className="relative aspect-[3/4] overflow-hidden bg-[#EFEAE1] border border-[#E3DCD2]">
              <Image
                src={ATELIER_IMAGES.atelierDrapeado}
                alt="Seda marfil drapeada artesanalmente en el taller"
                fill
                sizes="(max-width: 768px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#6D655C]">
              02 — Curaduría de sedas, caídas al bies y terminaciones manuales
            </p>
          </Reveal>
        </section>

        {/* Pilares del Atelier */}
        <Reveal className="grid grid-cols-1 md:grid-cols-3 gap-8 border-y border-[#E3DCD2] py-16">
          {PILLARS.map((item) => (
            <div key={item.num} className="space-y-3">
              <span className="font-serif italic text-xl text-[#9B7E52]">
                {item.num}
              </span>
              <h2 className="text-xs uppercase tracking-[0.22em] font-medium">
                {item.title}
              </h2>
              <p className="text-sm font-light text-[#6D655C] leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </Reveal>

        {/* Cita Privada */}
        <Reveal className="bg-white border border-[#E3DCD2] p-10 md:p-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#9B7E52]">
              Turnos Privados
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-light">
              ¿Lista para tu primera entrevista de diseño?
            </h2>
            <p className="text-sm font-light text-[#6D655C]">
              Coordina directamente por WhatsApp el día y horario para
              tu toma de medidas.
            </p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#1C1817] text-[#F7F4EF] px-8 py-4 text-[10px] uppercase tracking-[0.24em] hover:bg-[#332C2A] transition-colors shrink-0"
          >
            Agendar por WhatsApp
            <ArrowUpRight className="w-4 h-4 stroke-[1.5]" />
          </a>
        </Reveal>
      </main>

      <Footer />
    </div>
  );
}

