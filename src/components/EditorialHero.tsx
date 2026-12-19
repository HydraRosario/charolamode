import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export function EditorialHero() {
  return (
    <section className="cover" aria-labelledby="cover-title">
      <div className="cover-copy">
        <div className="cover-kicker"><span className="cover-rule" /> CHAROLAMODE · Moda de autor</div>
        <div className="cover-heading">
          <h1 id="cover-title">La elegancia<br />de ser <em>única.</em></h1>
          <p>Alta costura de autor. Diseños a medida que nacen del encuentro entre tu identidad y el oficio artesanal del taller.</p>
          <div className="cover-actions">
            <Link href="#colecciones" className="editorial-button">Explorar colecciones <ArrowUpRight size={17} strokeWidth={1.5} /></Link>
          </div>
        </div>
        <Link href="#colecciones" className="cover-scroll"><ArrowDown size={16} strokeWidth={1.4} /> Deslizá para descubrir</Link>
      </div>
      <div className="cover-image">
        <Image src="/images/agata_01.jpg" alt="Vestido de alta costura marfil de la colección Ágata" fill priority sizes="(max-width: 760px) 100vw, 54vw" className="cover-photo" />
        <div className="cover-caption">
          <div><span>Editorial 01</span><strong>Ágata</strong></div>
          <Link href="/colecciones/agata" aria-label="Descubrir colección Ágata"><ArrowUpRight size={21} strokeWidth={1.4} /></Link>
        </div>
      </div>
    </section>
  );
}


