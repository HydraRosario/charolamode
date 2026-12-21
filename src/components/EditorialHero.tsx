import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "lucide-react";

export function EditorialHero() {
  return (
    <section className="intro-cover" aria-labelledby="cover-title">
      <div className="intro-copy">
        <h1 id="cover-title">La elegancia<br />de ser <em>única.</em></h1>
        <p>Moda de autor y diseños a medida. Descubrí las siluetas, los textiles y el proceso detrás de cada vestido.</p>
        <Link href="#colecciones" className="intro-scroll">
          <span className="intro-scroll-icon"><ArrowDown size={19} strokeWidth={1.5} /></span>
          Explorar la galería
        </Link>
      </div>
      <div className="intro-photo">
        <Image src="/images/portada/38810253.jpg" alt="Referencia editorial de una silueta blanca con tejido al viento" fill priority sizes="(max-width: 760px) 100vw, 62vw" className="intro-image" />
      </div>
    </section>
  );
}
