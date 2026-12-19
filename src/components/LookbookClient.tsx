"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { X, ArrowUpRight, ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { Collection, buildWhatsAppUrl } from "@/data/collections";
import { Reveal } from "./Reveal";

interface LookbookClientProps {
  collection: Collection;
}

export function LookbookClient({ collection }: LookbookClientProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [activeImage, setActiveImage] = useState<"main" | "detail">("main");

  const selectedPiece =
    selectedIndex !== null ? collection.pieces[selectedIndex] : null;

  const openPiece = (idx: number) => {
    setSelectedIndex(idx);
    setActiveImage("main");
  };

  const goNext = useCallback(() => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % collection.pieces.length);
    setActiveImage("main");
  }, [selectedIndex, collection.pieces.length]);

  const goPrev = useCallback(() => {
    if (selectedIndex === null) return;
    setSelectedIndex(
      (selectedIndex - 1 + collection.pieces.length) % collection.pieces.length
    );
    setActiveImage("main");
  }, [selectedIndex, collection.pieces.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, goNext, goPrev]);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
        {collection.pieces.map((piece, idx) => (
          <Reveal
            key={piece.id}
            delay={idx * 0.08}
            className={idx % 3 === 1 ? "lg:mt-14" : ""}
          >
            <article
              onClick={() => openPiece(idx)}
              data-cursor="Ver Pieza"
              className="group cursor-pointer"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EFEAE1] border border-[#E3DCD2]">
                <Image
                  src={piece.image}
                  alt={`${piece.name} — Colección ${collection.name}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center group-hover:scale-[1.035] transition-transform duration-700"
                />
                <div className="absolute bottom-4 right-4 bg-[#F7F4EF]/92 backdrop-blur-sm px-3.5 py-2 text-[9px] uppercase tracking-[0.22em] text-[#1C1817] border border-[#E3DCD2] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Ver Ficha &amp; Medidas
                </div>
              </div>

              <div className="mt-4 flex items-baseline justify-between border-b border-[#E3DCD2] pb-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#9B7E52]">
                    {piece.code} · {piece.silhouette}
                  </p>
                  <h2 className="font-serif text-2xl font-light mt-0.5 group-hover:italic group-hover:text-[#8C6D46] transition-all">
                    {piece.name}
                  </h2>
                </div>
                <ArrowUpRight className="w-4 h-4 stroke-[1.25] text-[#6D655C] group-hover:text-[#1C1817] transition-colors" />
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Visor Editorial Inmersivo con Navegación Continua */}
      {selectedPiece && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#1C1817]/82 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          onClick={() => setSelectedIndex(null)}
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="bg-[#F7F4EF] text-[#1C1817] max-w-5xl w-full max-h-[92vh] overflow-y-auto grid grid-cols-1 md:grid-cols-12 border border-[#E3DCD2] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Columna Imagen */}
            <div className="md:col-span-6 bg-[#EFEAE1] relative min-h-[380px] md:min-h-[580px]">
              <motion.div
                key={
                  activeImage === "detail" && selectedPiece.detailImage
                    ? selectedPiece.detailImage
                    : selectedPiece.image
                }
                initial={{ opacity: 0.4 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0"
              >
                <Image
                  src={
                    activeImage === "detail" && selectedPiece.detailImage
                      ? selectedPiece.detailImage
                      : selectedPiece.image
                  }
                  alt={selectedPiece.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </motion.div>

                {selectedPiece.detailImage && (
                  <div className="absolute bottom-4 left-4 z-10 flex gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveImage("main")}
                      className={`px-3 py-1.5 text-[9px] uppercase tracking-[0.2em] border transition-colors cursor-pointer ${
                        activeImage === "main"
                          ? "bg-[#1C1817] text-[#F7F4EF] border-[#1C1817]"
                          : "bg-[#F7F4EF]/90 text-[#1C1817] border-[#E3DCD2]"
                      }`}
                    >
                      Silueta
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveImage("detail")}
                      className={`px-3 py-1.5 text-[9px] uppercase tracking-[0.2em] border transition-colors cursor-pointer ${
                        activeImage === "detail"
                          ? "bg-[#1C1817] text-[#F7F4EF] border-[#1C1817]"
                          : "bg-[#F7F4EF]/90 text-[#1C1817] border-[#E3DCD2]"
                      }`}
                    >
                      Oficio &amp; Textura
                    </button>
                  </div>
                )}
              </div>

              {/* Columna Ficha de Autor */}
              <div className="md:col-span-6 p-8 md:p-12 flex flex-col justify-between space-y-8">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.26em] text-[#9B7E52]">
                        Colección {collection.name} · {selectedPiece.code}
                      </p>
                      <h3 className="font-serif text-3xl md:text-4xl font-light mt-2">
                        {selectedPiece.name}
                      </h3>
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[#6D655C] mt-1">
                        {selectedPiece.silhouette} · {selectedPiece.atelierHours}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(null)}
                      aria-label="Cerrar ficha"
                      className="p-2 -mr-2 text-[#6D655C] hover:text-[#1C1817] cursor-pointer"
                    >
                      <X className="w-5 h-5 stroke-[1.5]" />
                    </button>
                  </div>

                  <p className="mt-6 text-sm font-light text-[#6D655C] leading-relaxed">
                    {selectedPiece.description}
                  </p>

                  <div className="mt-8 pt-6 border-t border-[#E3DCD2] space-y-4">
                    <h4 className="text-[10px] uppercase tracking-[0.24em] text-[#1C1817] font-medium">
                      Materiales &amp; Confección
                    </h4>
                    <ul className="space-y-1.5 text-sm font-light text-[#6D655C]">
                      {selectedPiece.materials.map((mat) => (
                        <li key={mat}>— {mat}</li>
                      ))}
                    </ul>
                    <p className="text-xs italic font-serif text-[#8C6D46] pt-1 flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5 stroke-[1.25]" />
                      {selectedPiece.craftNotes}
                    </p>
                  </div>
                </div>

                <div className="space-y-5">
                  <div className="pt-6 border-t border-[#E3DCD2] space-y-3">
                    <a
                      href={buildWhatsAppUrl(
                        `Hola, me encantó el vestido "${selectedPiece.name}" (${selectedPiece.code}) de la colección ${collection.name}. Me gustaría coordinar un turno en el atelier para asesoramiento y toma de medidas.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#1C1817] text-[#F7F4EF] px-6 py-4 text-[10px] uppercase tracking-[0.24em] hover:bg-[#332C2A] transition-colors"
                    >
                      Consultar por esta pieza / Agendar Medidas
                      <ArrowUpRight className="w-4 h-4 stroke-[1.5]" />
                    </a>
                  </div>

                  {/* Navegación continua entre looks */}
                  <div className="flex items-center justify-between pt-2 border-t border-[#E3DCD2] text-[10px] uppercase tracking-[0.22em] text-[#6D655C]">
                    <button
                      type="button"
                      onClick={goPrev}
                      className="inline-flex items-center gap-2 hover:text-[#1C1817] transition-colors cursor-pointer py-1"
                    >
                      <ArrowLeft className="w-3.5 h-3.5 stroke-[1.5]" />
                      Anterior
                    </button>
                    <span>
                      {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                      {String(collection.pieces.length).padStart(2, "0")}
                    </span>
                    <button
                      type="button"
                      onClick={goNext}
                      className="inline-flex items-center gap-2 hover:text-[#1C1817] transition-colors cursor-pointer py-1"
                    >
                      Siguiente
                      <ArrowRight className="w-3.5 h-3.5 stroke-[1.5]" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
    </>
  );
}

