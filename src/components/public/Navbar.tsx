"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, Menu, X } from "lucide-react";
import { COMPANY_CONFIG } from "@/config/company";

// Barra de navegacion flotante (Island / Capsule Navbar) con auto-ocultamiento inteligente
export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);
  const isVisibleRef = useRef(true);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Cerca del tope siempre visible
      if (currentScrollY < 60) {
        if (!isVisibleRef.current) {
          isVisibleRef.current = true;
          setIsVisible(true);
        }
        lastScrollY.current = currentScrollY;
        return;
      }

      // Si el menu movil esta abierto, mantener visible
      if (mobileMenuOpen) {
        if (!isVisibleRef.current) {
          isVisibleRef.current = true;
          setIsVisible(true);
        }
        return;
      }

      // Umbral antiparpadeo para scroll (solo actualiza el estado al cambiar de sentido)
      const diff = currentScrollY - lastScrollY.current;
      if (diff > 8 && isVisibleRef.current) {
        isVisibleRef.current = false;
        setIsVisible(false);
      } else if (diff < -8 && !isVisibleRef.current) {
        isVisibleRef.current = true;
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mobileMenuOpen]);

  return (
    <div
      className={`fixed top-0 inset-x-0 z-50 flex flex-col items-center px-3.5 sm:px-6 pt-3.5 sm:pt-5 pointer-events-none transition-transform duration-300 ease-in-out ${
        isVisible ? "translate-y-0" : "-translate-y-[160%]"
      }`}
    >
      {/* Capsula Flotante Principal con mayor altura en móvil para comodidad táctil */}
      <header className="pointer-events-auto w-full max-w-6xl bg-white text-text-primary rounded-2xl sm:rounded-full border border-neutral-200/90 shadow-[0_12px_36px_-10px_rgba(0,0,0,0.15),0_2px_8px_rgba(0,0,0,0.04)] px-4 sm:px-6 h-[72px] sm:h-[74px] flex items-center justify-between gap-4 transition-all">
        {/* Identidad con Logotipo Oficial y Marco Naranja */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden shrink-0 ring-2 ring-brand-accent/40 group-hover:ring-brand-accent shadow-xs group-hover:shadow-md group-hover:shadow-brand-accent/20 transition-all duration-300 bg-white">
            <Image
              src="/images/logo-redondo.webp"
              alt={COMPANY_CONFIG.tradeName}
              fill
              unoptimized
              loading="eager"
              sizes="48px"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-[15px] sm:text-base font-black tracking-tight text-brand-primary font-heading leading-tight group-hover:text-neutral-900 transition-colors">
              {COMPANY_CONFIG.tradeName}
            </span>
            <div className="flex items-center gap-1.5 text-[9.5px] sm:text-[10px] font-extrabold tracking-wider uppercase text-neutral-500">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-accent inline-block shrink-0" />
              <span>
                <strong className="text-brand-accent font-black">RIF</strong> {COMPANY_CONFIG.rifFormatted}
              </span>
            </div>
          </div>
        </Link>

        {/* Navegacion Central de Escritorio */}
        <nav className="hidden md:flex items-center gap-7 text-xs font-bold uppercase tracking-wider text-neutral-600">
          <Link
            href="/"
            className="hover:text-brand-accent transition-colors duration-200 py-1"
          >
            Inicio
          </Link>
          <Link
            href="/#catalogo"
            className="hover:text-brand-accent transition-colors duration-200 py-1"
          >
            Catálogo
          </Link>
          <Link
            href="/#asesores"
            className="hover:text-brand-accent transition-colors duration-200 py-1"
          >
            Nuestros Asesores
          </Link>
          <Link
            href="/#nosotros"
            className="hover:text-brand-accent transition-colors duration-200 py-1"
          >
            Nosotros
          </Link>
          <Link
            href="/#contacto"
            className="hover:text-brand-accent transition-colors duration-200 py-1"
          >
            Contacto
          </Link>
        </nav>

        {/* Acceso al Panel Admin y Menu Movil con mayor area de toque tactil */}
        <div className="flex items-center gap-2">
          <a
            href="/admin/login"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-800 hover:text-brand-accent bg-orange-50/90 hover:bg-orange-100 border border-orange-200/80 hover:border-brand-accent/50 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full transition-all shadow-2xs active:scale-95 cursor-pointer"
            title="Acceso al panel administrativo"
          >
            <ShieldCheck className="w-4 h-4 text-brand-accent shrink-0" />
            <span className="inline text-xs">Admin</span>
          </a>

          {/* Boton Hamburguesa para Pantallas Moviles */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 text-neutral-700 hover:text-brand-accent hover:bg-orange-50 rounded-xl transition-colors cursor-pointer"
            aria-label="Abrir menú"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-brand-accent" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Menu Desplegable Movil Flotante */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto w-full max-w-6xl mt-2.5 p-4 bg-white rounded-2xl border border-neutral-200/90 shadow-2xl space-y-1.5 animate-in slide-in-from-top-2 duration-150">
          <a
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-neutral-700 hover:text-brand-accent transition-colors"
          >
            Inicio
          </a>
          <a
            href="/#catalogo"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-neutral-700 hover:text-brand-accent transition-colors"
          >
            Catálogo
          </a>
          <a
            href="/#asesores"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-neutral-700 hover:text-brand-accent transition-colors"
          >
            Nuestros Asesores
          </a>
          <a
            href="/#nosotros"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-neutral-700 hover:text-brand-accent transition-colors"
          >
            Nosotros
          </a>
          <a
            href="/#contacto"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-neutral-700 hover:text-brand-accent transition-colors"
          >
            Contacto
          </a>

          {/* Enlace directo y destacado a Login Administrativo en menu movil */}
          <div className="pt-2 border-t border-neutral-200/80 mt-2">
            <a
              href="/admin/login"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 px-3.5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider bg-brand-primary text-white hover:bg-brand-accent transition-colors shadow-sm"
            >
              <ShieldCheck className="w-4 h-4 text-brand-accent" />
              <span>Acceso Administrativo</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
