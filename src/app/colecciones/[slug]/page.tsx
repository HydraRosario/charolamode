import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LookbookClient } from "@/components/LookbookClient";
import {
  COLLECTIONS,
  getCollectionBySlug,
} from "@/data/collections";

export async function generateStaticParams() {
  return COLLECTIONS.map((col) => ({ slug: col.slug }));
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);

  if (!collection) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4EF] text-[#1C1817]">
      <Navbar />

      <main className="flex-1 pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto w-full">
        <Link
          href="/#colecciones"
          className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-[#6D655C] hover:text-[#1C1817] transition-colors mb-10"
        >
          <ArrowLeft className="w-3.5 h-3.5 stroke-[1.5]" />
          Todas las Colecciones
        </Link>

        <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-16 border-b border-[#E3DCD2] mb-16 items-end">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#9B7E52]">
              Colección {collection.number} · {collection.season}
            </p>
            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-light">
              {collection.name}
            </h1>
            <p className="font-serif italic text-xl text-[#8C6D46]">
              {collection.subtitle}
            </p>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm font-light text-[#6D655C] leading-relaxed">
              {collection.concept}
            </p>
          </div>
        </header>

        <LookbookClient collection={collection} />
      </main>

      <Footer />
    </div>
  );
}
