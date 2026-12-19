"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { COLLECTIONS } from "@/data/collections";

export function CollectionExhibit() {
  const [index, setIndex] = useState(0);
  const collection = COLLECTIONS[index];
  const move = (direction: number) => setIndex(current => (current + direction + COLLECTIONS.length) % COLLECTIONS.length);

  return (
    <div className="exhibit">
      <div className="exhibit-visual">
        <div className="exhibit-image" key={collection.slug}>
          <Image src={collection.heroImage} alt={`Silueta de la colección ${collection.name}`} fill sizes="(max-width: 760px) 100vw, 48vw" className="object-cover" />
        </div>
        <div className="exhibit-controls">
          <span>Archivo / {collection.number}</span>
          <div>
            <button type="button" onClick={() => move(-1)} aria-label="Colección anterior"><ArrowLeft size={18} /></button>
            <button type="button" onClick={() => move(1)} aria-label="Colección siguiente"><ArrowRight size={18} /></button>
          </div>
        </div>
      </div>
      <div className="exhibit-panel">
        <div className="exhibit-label"><span>Estudio de colección</span><span>0{index + 1} / 0{COLLECTIONS.length}</span></div>
        <div className="exhibit-story" key={collection.slug} aria-live="polite">
          <h3>{collection.name}</h3>
          <p className="exhibit-subtitle">{collection.subtitle}</p>
          <p className="exhibit-description">{collection.concept}</p>
          <Link href={`/colecciones/${collection.slug}`} className="editorial-button">Abrir lookbook <ArrowUpRight size={17} /></Link>
        </div>
        <div className="exhibit-list" aria-label="Seleccionar colección">
          {COLLECTIONS.map((item, i) => (
            <button key={item.slug} type="button" onClick={() => setIndex(i)} aria-pressed={index === i}>
              <span className="exhibit-list-number">{item.number}</span>
              <span>{item.name}</span>
              <ArrowUpRight size={18} strokeWidth={1.5} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
