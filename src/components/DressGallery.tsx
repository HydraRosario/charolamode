import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { COLLECTIONS, type Collection } from "@/data/collections";

export function DressGallery({ collection }: { collection: Collection }) {
  return (
    <div className="dress-grid">
      {collection.pieces.map((piece, index) => (
        <article className="dress-card" key={piece.id}>
          <Link href={`/colecciones/${collection.slug}/${piece.id}`} className="dress-card-link">
            <div className="dress-photo">
              <Image src={piece.image} alt={`Vestido ${piece.name}, referencia visual de la colección ${collection.name}`} fill sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" className="object-contain" />
              <span className="dress-index">{String(index + 1).padStart(2, "0")} / {collection.number}</span>
              <span className="dress-open" aria-hidden="true"><ArrowUpRight size={20} strokeWidth={1.4} /></span>
            </div>
            <div className="dress-card-info">
              <div><p>{piece.silhouette}</p><h3>{piece.name}</h3></div>
              <span className="dress-detail-link">Ver ficha <ArrowUpRight size={15} /></span>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}

export function CollectionGallery() {
  return (
    <section id="colecciones" className="collection-section">
      <div className="section-heading">
        <div><p className="section-kicker"><span /> Galería de diseños</p><h2>Colecciones <em>de autor</em></h2></div>
        <p>Explorá los diseños de cada colección y descubrí la historia detrás de cada pieza. Las fotografías y fichas actuales son referencias de muestra.</p>
      </div>
      <nav className="collection-index" aria-label="Ir a una colección">
        {COLLECTIONS.map(collection => <a key={collection.slug} href={`#${collection.slug}`}><small>{collection.number}</small>{collection.name} <span>↓</span></a>)}
      </nav>
      {COLLECTIONS.map(collection => (
        <section className="gallery-group" id={collection.slug} key={collection.slug} aria-labelledby={`title-${collection.slug}`}>
          <div className="gallery-group-heading">
            <div><p className="gallery-number">Colección {collection.number}</p><h3 id={`title-${collection.slug}`}>{collection.name}</h3></div>
            <p>{collection.subtitle}</p>
          </div>
          <DressGallery collection={collection} />
        </section>
      ))}
    </section>
  );
}

