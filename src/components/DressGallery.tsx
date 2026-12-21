"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { COLLECTIONS, buildWhatsAppUrl, type Collection, type DressPiece } from "@/data/collections";
import { FashionSketch } from "./FashionSketch";

type Look = { collection: Collection; piece: DressPiece };

function GalleryWall({ collections, showFilters }: { collections: Collection[]; showFilters: boolean }) {
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState<Look | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const visible = collections.filter(collection => filter === "all" || collection.slug === filter)
    .flatMap(collection => collection.pieces.map(piece => ({ collection, piece })));
  const open = (look: Look) => {
    setSelected(look);
    dialog.current?.showModal();
  };
  const move = (direction: number) => {
    if (!selected) return;
    const index = visible.findIndex(look => look.piece.id === selected.piece.id);
    setSelected(visible[(index + direction + visible.length) % visible.length]);
  };

  return (
    <>
      {showFilters && (
        <div className="gallery-toolbar">
          <div className="gallery-filters" role="group" aria-label="Filtrar galería por colección">
            <button type="button" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>Todos</button>
            {collections.map(collection => (
              <button type="button" key={collection.slug} aria-pressed={filter === collection.slug} onClick={() => setFilter(collection.slug)}>{collection.name}</button>
            ))}
          </div>
          <span className="gallery-count" aria-live="polite">{visible.length} diseños</span>
        </div>
      )}
      <div className="social-grid">
        {visible.map(look => (
          <article className="social-card" key={look.piece.id}>
            <button type="button" className="social-card-button" onClick={() => open(look)} aria-label={`Ver ficha de ${look.piece.name}, colección ${look.collection.name}`}>
              <div className="social-photo">
                <Image src={look.piece.image} alt={`Referencia visual de ${look.piece.name}`} fill sizes="(max-width: 600px) 50vw, (max-width: 1000px) 33vw, 25vw" className="object-contain" />
                <span className="social-badge">{look.collection.name}</span>
                <span className="social-open" aria-hidden="true"><ArrowUpRight size={19} /></span>
              </div>
              <div className="social-caption"><span>{look.piece.name}</span><small>Ver ficha</small></div>
            </button>
          </article>
        ))}
      </div>
      <dialog ref={dialog} className="look-dialog" onClose={() => setSelected(null)} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }} aria-label="Ficha del diseño">
        <button type="button" className="dialog-close" onClick={() => dialog.current?.close()} aria-label="Cerrar ficha"><X size={22} /></button>
        {selected && (
          <div className="dialog-content">
            <div className="dialog-visual">
              <div className="dialog-photo"><Image src={selected.piece.image} alt={`Referencia de ${selected.piece.name}`} fill sizes="(max-width: 760px) 90vw, 40vw" className="object-contain" /></div>
              <div className="dialog-sketch"><FashionSketch piece={selected.piece} /><span>Figurín conceptual</span></div>
            </div>
            <div className="dialog-copy">
              <p className="gallery-number">{selected.collection.name} · {selected.piece.code}</p>
              <h2>{selected.piece.name}</h2>
              <p className="piece-subtitle">{selected.piece.silhouette}</p>
              <h3>Historia del diseño</h3><p>{selected.piece.story}</p>
              <h3>Técnicas</h3><ul>{selected.piece.techniques.map(technique => <li key={technique}>{technique}</li>)}</ul>
              <h3>Materiales</h3><p>{selected.piece.materials.join(" · ")}</p>
              <p className="sample-note">Fotografía de referencia y ficha conceptual de muestra.</p>
              <div className="dialog-actions">
                <Link href={`/colecciones/${selected.collection.slug}/${selected.piece.id}`} className="editorial-text-link" onClick={() => dialog.current?.close()}>Abrir ficha completa <ArrowUpRight size={16} /></Link>
                <a href={buildWhatsAppUrl(`Hola, quisiera consultar por el diseño ${selected.piece.name}.`)} target="_blank" rel="noopener noreferrer" className="editorial-text-link">Consultar <ArrowUpRight size={16} /></a>
              </div>
              <div className="dialog-navigation">
                <button type="button" onClick={() => move(-1)}><ArrowLeft size={16} /> Anterior</button>
                <button type="button" onClick={() => move(1)}>Siguiente <ArrowRight size={16} /></button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

export function DressGallery({ collection }: { collection: Collection }) {
  return <GalleryWall collections={[collection]} showFilters={false} />;
}

export function CollectionGallery() {
  return (
    <section id="colecciones" className="collection-section social-gallery">
      <div className="section-heading">
        <div><p className="section-kicker"><span /> Galería de diseños</p><h2>Explorá <em>las colecciones.</em></h2></div>
        <p>Una mirada a las siluetas, técnicas e historias de cada diseño. Las imágenes actuales son referencias de muestra.</p>
      </div>
      <GalleryWall collections={COLLECTIONS} showFilters />
    </section>
  );
}
