"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ATELIER_IMAGES, buildWhatsAppUrl } from "@/data/collections";

const OCCASIONS = [
  "Diseño a Medida",
  "Fiesta & Gala",
  "Novia",
  "Pieza de Colección",
];

const TIME_PREFS = ["Mañana", "Tarde", "A convenir"];

export function PrivateSalonSection() {
  const [occasion, setOccasion] = useState(OCCASIONS[0]);
  const [timePref, setTimePref] = useState(TIME_PREFS[2]);

  const message = `Hola, me gustaría coordinar una entrevista privada en el atelier.\n• Motivo: ${occasion}\n• Preferencia horaria: ${timePref}\nQuedo atenta para coordinar día y toma de medidas.`;

  return (
    <section className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="bg-[#24181A] text-[#F7F4EF] p-8 sm:p-14 md:p-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center border border-[#9B7E52]/30">
        <div className="lg:col-span-7 space-y-7">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#B69B74]">
            Salón Privado · Atención Personalizada
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-light leading-tight">
            Coordina tu entrevista privada con{" "}
            <span className="italic text-[#E5D3B3]">el atelier</span>
          </h2>
          <p className="text-sm font-light text-white/80 max-w-xl leading-relaxed">
            Selecciona el motivo de tu consulta y tu preferencia horaria para
            iniciar la conversación por WhatsApp con el detalle listo.
          </p>

          {/* Selector elegante de motivo y franja */}
          <div className="space-y-4 pt-1">
            <div className="space-y-2">
              <span className="block text-[9px] uppercase tracking-[0.24em] text-[#B69B74]">
                01 · Motivo de la cita
              </span>
              <div className="flex flex-wrap gap-2">
                {OCCASIONS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setOccasion(item)}
                    className={`px-3.5 py-2 text-[10px] uppercase tracking-[0.18em] border transition-colors cursor-pointer ${
                      occasion === item
                        ? "bg-[#F7F4EF] text-[#1C1817] border-[#F7F4EF]"
                        : "border-white/20 text-white/75 hover:border-[#B69B74]"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <span className="block text-[9px] uppercase tracking-[0.24em] text-[#B69B74]">
                02 · Preferencia horaria
              </span>
              <div className="flex flex-wrap gap-2">
                {TIME_PREFS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setTimePref(slot)}
                    className={`px-3.5 py-2 text-[10px] uppercase tracking-[0.18em] border transition-colors cursor-pointer ${
                      timePref === slot
                        ? "bg-[#B69B74] text-[#1C1817] border-[#B69B74]"
                        : "border-white/20 text-white/75 hover:border-[#B69B74]"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-2">
            <a
              href={buildWhatsAppUrl(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#F7F4EF] text-[#1C1817] px-8 py-4 text-[10px] uppercase tracking-[0.24em] font-medium hover:bg-[#E5D3B3] transition-colors"
            >
              Solicitar Turno por WhatsApp
              <ArrowUpRight className="w-4 h-4 stroke-[1.5]" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative aspect-[4/3] overflow-hidden border border-[#9B7E52]/40">
            <Image
              src={ATELIER_IMAGES.conciergeAtelier}
              alt="Mesa de alta costura con seda champán, tijeras doradas y bocetos en el atelier"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

