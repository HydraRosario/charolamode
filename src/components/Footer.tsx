import React from "react";
import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { CopyrightYear } from "./CopyrightYear";
import { COLLECTIONS, buildWhatsAppUrl } from "@/data/collections";

export function Footer() {
  const conciergeUrl = buildWhatsAppUrl(
    "Hola, quisiera hacer una consulta sobre tus diseños de alta costura."
  );

  return (
    <footer className="bg-[#1C1817] text-[#F7F4EF] border-t border-[#9B7E52]/25">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/15">
          <div className="md:col-span-5 space-y-6">
            <div className="footer-identity"><BrandLogo variant="light" size="md" /></div>
            <a className="footer-instagram text-sm text-white/75 hover:text-white" href="https://www.instagram.com/charolamode/" target="_blank" rel="noopener noreferrer">Instagram · @charolamode</a>
            <p className="font-serif text-xl md:text-2xl font-light text-white/85 max-w-sm leading-relaxed">
              Moda creativa y alta costura de autor. Cada pieza nace de una
              entrevista privada y un trabajo artesanal a medida.
            </p>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h3 className="text-[10px] uppercase tracking-[0.25em] text-[#B69B74]">
              Colecciones
            </h3>
            <ul className="space-y-2.5 text-sm font-light">
              {COLLECTIONS.map((col) => (
                <li key={col.slug}>
                  <Link
                    href={`/colecciones/${col.slug}`}
                    className="text-white/80 hover:text-[#B69B74] transition-colors"
                  >
                    {col.number} — {col.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h3 className="text-[10px] uppercase tracking-[0.25em] text-[#B69B74]">
              Taller &amp; Turnos privados
            </h3>
            <p className="text-sm font-light text-white/75 leading-relaxed">
              Atención exclusiva con cita previa para toma de medidas, selección
              de textiles y pruebas personalizadas.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <a
                href={conciergeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center border border-[#9B7E52] px-5 py-2.5 text-[10px] uppercase tracking-[0.22em] text-[#F7F4EF] hover:bg-[#9B7E52] hover:text-[#1C1817] transition-colors"
              >
                WhatsApp Directo
              </a>
              <Link
                href="/atelier"
                className="inline-flex items-center px-2 py-2.5 text-[10px] uppercase tracking-[0.22em] text-white/70 hover:text-white transition-colors"
              >
                Conocer el taller →
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-white/50 tracking-wide">
          <p>© <CopyrightYear /> CHAROLAMODE</p>
          <p className="uppercase tracking-[0.2em] text-[10px] text-[#B69B74]/80">
            Atención Exclusiva con Cita Previa
          </p>
        </div>
        <p className="footer-credits">Powered by <a href="https://www.instagram.com/hhhestudios/" target="_blank" rel="noopener noreferrer">HHHESTUDIOS</a> / Desingned by <a href="https://www.instagram.com/hydra_rosario/" target="_blank" rel="noopener noreferrer">HydraRosario</a></p>
      </div>
    </footer>
  );
}




