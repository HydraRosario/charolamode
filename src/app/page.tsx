import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { EditorialHero } from "@/components/EditorialHero";
import { PrivateSalonSection } from "@/components/PrivateSalonSection";
import { ATELIER_IMAGES } from "@/data/collections";
import { CollectionExhibit } from "@/components/CollectionExhibit";

export default function HomePage() {
  return (
    <div className="home-shell">
      <Navbar />
      <main>
        <EditorialHero />
        <section id="colecciones" className="collection-section">
          <div className="section-heading">
            <div>
              <p className="section-kicker"><span /> Archivo de autor</p>
              <h2>Colecciones <em>de autor</em></h2>
            </div>
            <p>Tres universos textiles. Explorá las siluetas y los detalles de cada colección.</p>
          </div>
          <CollectionExhibit />
        </section>
        <section id="proceso" className="atelier-feature">
          <div className="atelier-photo">
            <Image src={ATELIER_IMAGES.conciergeAtelier} alt="Sedas y herramientas de trabajo sobre la mesa del atelier" fill sizes="(max-width: 760px) 100vw, 52vw" className="object-cover" />
          </div>
          <div className="atelier-copy">
            <p className="section-kicker"><span /> El oficio</p>
            <h2>El arte de <em>hacer a medida.</em></h2>
            <p>Desde la primera conversación hasta la última prueba, cada pieza se construye alrededor de tu silueta. Moldería, selección de textiles y confección artesanal en el atelier.</p>
            <Link href="/atelier" className="editorial-text-link">Conocer el atelier <ArrowUpRight size={17} /></Link>
          </div>
        </section>
        <div id="turnos" className="turnos-wrap"><PrivateSalonSection /></div>
      </main>
      <Footer />
    </div>
  );
}


