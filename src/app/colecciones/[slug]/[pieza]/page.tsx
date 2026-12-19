import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FashionSketch } from "@/components/FashionSketch";
import { COLLECTIONS, buildWhatsAppUrl, getCollectionBySlug } from "@/data/collections";

export function generateStaticParams() {
  return COLLECTIONS.flatMap(collection => collection.pieces.map(piece => ({ slug: collection.slug, pieza: piece.id })));
}

export default async function PiecePage({ params }: { params: Promise<{ slug: string; pieza: string }> }) {
  const { slug, pieza } = await params;
  const collection = getCollectionBySlug(slug);
  const piece = collection?.pieces.find(item => item.id === pieza);
  if (!collection || !piece) notFound();
  const next = collection.pieces[(collection.pieces.indexOf(piece) + 1) % collection.pieces.length];

  return (
    <div className="home-shell">
      <Navbar />
      <main className="piece-page">
        <Link href={`/#${collection.slug}`} className="piece-back"><ArrowLeft size={16} /> Volver a {collection.name}</Link>
        <div className="piece-layout">
          <div className="piece-photo">
            <Image src={piece.image} alt={`Referencia visual de ${piece.name}`} fill priority sizes="(max-width: 760px) 100vw, 50vw" className="object-contain" />
          </div>
          <div className="piece-copy">
            <p className="section-kicker"><span /> {collection.name} · {piece.code}</p>
            <h1>{piece.name}</h1>
            <p className="piece-subtitle">{piece.silhouette}</p>
            <p className="piece-intro">{piece.description}</p>
            <a className="editorial-button" href={buildWhatsAppUrl(`Hola, quisiera consultar por el diseño ${piece.name} de la colección ${collection.name}.`)} target="_blank" rel="noopener noreferrer">Consultar diseño <ArrowUpRight size={17} /></a>
          </div>
        </div>
        <section className="process-sheet">
          <div className="sketch-panel">
            <FashionSketch piece={piece} />
            <p>Figurín conceptual · {piece.code}</p>
          </div>
          <div className="process-copy">
            <p className="section-kicker"><span /> Cuaderno de diseño</p>
            <h2>Del concepto <em>al vestido.</em></h2>
            <h3>Historia del diseño</h3><p>{piece.story}</p>
            <h3>Técnicas de confección</h3>
            <ul>{piece.techniques.map(technique => <li key={technique}>{technique}</li>)}</ul>
            <h3>Materiales previstos</h3>
            <p>{piece.materials.join(" · ")}</p>
            <p className="sample-note">Ficha de muestra. Fotografía de referencia, figurín e historia conceptuales.</p>
          </div>
        </section>
        <Link href={`/colecciones/${collection.slug}/${next.id}`} className="editorial-text-link">Siguiente diseño · {next.name} <ArrowUpRight size={17} /></Link>
      </main>
      <Footer />
    </div>
  );
}
