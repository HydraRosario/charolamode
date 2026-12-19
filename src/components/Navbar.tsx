"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { ATELIER_IMAGES, COLLECTIONS } from "@/data/collections";

export function Navbar() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Link href="/" className="wordmark" aria-label="Atelier, inicio">
            <span>Atelier<span className="wordmark-dot">.</span></span><small>ALTA COSTURA</small>
          </Link>
          <nav className="desktop-nav" aria-label="Navegación principal">
            <Link href="/#colecciones">Colecciones</Link>
            <Link href="/atelier">Atelier</Link>
          </nav>
          <div className="header-end">
            <Link href="/#turnos" className="header-book">Reservar cita <ArrowUpRight size={15} strokeWidth={1.5} /></Link>
            <button type="button" className="menu-toggle" aria-label="Abrir menú" aria-expanded={open} onClick={() => setOpen(true)}><Menu size={23} strokeWidth={1.5} /></button>
          </div>
        </div>
      </header>
      {open && (
        <div className="menu-overlay" role="dialog" aria-modal="true" aria-label="Menú principal">
          <div className="menu-top"><span className="wordmark">Atelier<span className="wordmark-dot">.</span></span><button type="button" onClick={() => setOpen(false)} aria-label="Cerrar menú"><X size={26} /></button></div>
          <nav className="menu-links">
            <Link href="/" onClick={() => setOpen(false)}>Inicio <ArrowUpRight /></Link>
            {COLLECTIONS.map(col => <Link key={col.slug} href={`/colecciones/${col.slug}`} onClick={() => setOpen(false)}>{col.name} <ArrowUpRight /></Link>)}
            <Link href="/atelier" onClick={() => setOpen(false)}>Atelier <ArrowUpRight /></Link>
            <Link href="/#turnos" onClick={() => setOpen(false)}>Reservar cita <ArrowUpRight /></Link>
          </nav>
          <div className="menu-image"><Image src={ATELIER_IMAGES.atelierSalon} alt="Interior del atelier" fill sizes="320px" className="object-cover" /></div>
        </div>
      )}
    </>
  );
}

