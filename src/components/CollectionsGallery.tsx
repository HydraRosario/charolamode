"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { COLLECTIONS, buildWhatsAppUrl } from "@/data/collections";

export function CollectionsGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [previewPieceIndex, setPreviewPieceIndex] = useState<number | null>(null);

  const activeCollection = COLLECTIONS[activeIndex];
  const activePiece =
    previewPieceIndex !== null
      ? activeCollection.pieces[previewPieceIndex]
      : null;

  const mainImage = activePiece
    ? activePiece.image
    : activeCollection.heroImage;
  const mainAlt = activePiece
    ? `${activePiece.name} — Colección ${activeCollection.name}`
    : `Colección ${activeCollection.name} — CHAROLAMODE`;

  const handleSelectCollection = (idx: number) => {
    setActiveIndex(idx);
    setPreviewPieceIndex(null);
  };

  return (
    <div className="space-y-10">
      {/* Selector superior tipo galería moderna */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E3DCD2] pb-6">
        <div className="flex flex-wrap gap-4 sm:gap-8">
          {COLLECTIONS.map((col, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={col.slug}
                type="button"
                onClick={() => handleSelectCollection(idx)}
                className={`relative group flex items-baseline gap-2.5 pb-2.5 transition-colors duration-300 cursor-pointer ${
                  isActive
                    ? "text-[#1C1817]"
                    : "text-[#6D655C] hover:text-[#1C1817]"
                }`}
              >
                <span className="font-serif italic text-sm text-[#9B7E52]">
                  {col.number}
                </span>
                <span className="font-serif text-2xl sm:text-3xl font-light tracking-tight">
                  {col.name}
                </span>
                {isActive && (
                  <motion.span
                    layoutId="collection-underline"
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#1C1817]"
                  />
                )}
              </button>
            );
          })}
        </div>

        <span className="text-[10px] uppercase tracking-[0.24em] text-[#6D655C]">
          Galería Interactiva · {activeCollection.pieces.length} Piezas
        </span>
      </div>

      {/* Escenario principal de galería */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Imagen protagonista con crossfade real */}
        <div className="lg:col-span-6">
          <Link
            href={`/colecciones/${activeCollection.slug}`}
            data-cursor="Explorar"
            className="block relative aspect-[4/5] w-full overflow-hidden bg-[#EFEAE1] border border-[#E3DCD2]"
          >
            <motion.div
              key={mainImage}
              initial={{ opacity: 0.35, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={mainImage}
                alt={mainAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </motion.div>

            <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between bg-[#F7F4EF]/92 backdrop-blur-sm px-4 py-2.5 border border-[#E3DCD2]">
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#1C1817]">
                {activePiece
                  ? `${activePiece.code} · ${activePiece.name}`
                  : `Colección ${activeCollection.number} · ${activeCollection.name}`}
              </span>
              {activePiece ? (
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    setPreviewPieceIndex(null);
                  }}
                  className="text-[9px] uppercase tracking-[0.2em] text-[#8C6D46] hover:underline cursor-pointer"
                >
                  Ver Portada
                </button>
              ) : (
                <span className="text-[9px] uppercase tracking-[0.2em] text-[#8C6D46]">
                  Abrir Lookbook →
                </span>
              )}
            </div>
          </Link>
        </div>

        {/* Narrativa + tira de previsualización */}
        <div className="lg:col-span-6 space-y-8">
          <motion.div
            key={activeCollection.slug + (activePiece?.id ?? "")}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-3"
          >
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#9B7E52]">
                {activePiece
                  ? `${activePiece.silhouette} · ${activePiece.atelierHours}`
                  : `${activeCollection.season} · ${activeCollection.number}`}
              </p>
              <h3 className="font-serif text-4xl sm:text-5xl font-light text-[#1C1817]">
                {activePiece ? activePiece.name : activeCollection.name}
              </h3>
              <p className="font-serif italic text-xl text-[#8C6D46]">
                {activePiece
                  ? `Colección ${activeCollection.name}`
                  : activeCollection.subtitle}
              </p>
              <p className="text-sm font-light text-[#6D655C] leading-relaxed pt-2 max-w-lg">
                {activePiece
                  ? activePiece.description
                  : activeCollection.concept}
              </p>
          </motion.div>

          {/* Tira de previsualización de piezas */}
          <div className="space-y-3">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#6D655C]">
              Previsualizar piezas de {activeCollection.name}
            </p>
            <div className="grid grid-cols-3 gap-4">
              {activeCollection.pieces.map((piece, pIdx) => {
                const isSelected = previewPieceIndex === pIdx;
                return (
                  <button
                    key={piece.id}
                    type="button"
                    onClick={() => setPreviewPieceIndex(pIdx)}
                    className={`group text-left cursor-pointer transition-all ${
                      isSelected
                        ? "opacity-100"
                        : "opacity-75 hover:opacity-100"
                    }`}
                  >
                    <div
                      className={`relative aspect-[3/4] overflow-hidden bg-[#EFEAE1] border-2 transition-colors ${
                        isSelected
                          ? "border-[#1C1817]"
                          : "border-transparent group-hover:border-[#9B7E52]"
                      }`}
                    >
                      <Image
                        src={piece.image}
                        alt={piece.name}
                        fill
                        sizes="(max-width: 1024px) 33vw, 15vw"
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <p className="mt-2 font-serif text-sm text-[#1C1817] truncate">
                      {piece.name}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Acciones */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href={`/colecciones/${activeCollection.slug}`}
              className="inline-flex items-center gap-2 bg-[#1C1817] text-[#F7F4EF] px-7 py-3.5 text-[10px] uppercase tracking-[0.24em] hover:bg-[#332C2A] transition-colors"
            >
              Abrir Lookbook Completo
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.5]" />
            </Link>

            <a
              href={buildWhatsAppUrl(
                `Hola, estuve viendo la colección ${activeCollection.name}${
                  activePiece ? ` (especialmente "${activePiece.name}")` : ""
                } y me gustaría coordinar un turno para asesoramiento y toma de medidas.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#1C1817]/30 px-6 py-3.5 text-[10px] uppercase tracking-[0.24em] text-[#1C1817] hover:border-[#1C1817] hover:bg-[#EFEAE1] transition-colors"
            >
              Consultar por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}


