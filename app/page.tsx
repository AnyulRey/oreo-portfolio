"use client";

import { useState } from "react";

export default function Home() {
  const artworks = [
    { title: "Personaje 1", src: "/art-1.jpeg" },
    { title: "Personaje 2", src: "/art-2.jpeg" },
    { title: "Personaje 3", src: "/art-3.jpeg" },
    { title: "Personaje 4", src: "/art-4.jpeg" },
    { title: "Personaje 5", src: "/art-5.jpeg" },
    { title: "Personaje 6", src: "/art-6.jpeg" },
    { title: "Personaje 6", src: "/art-7.jpeg" },
    { title: "Personaje 6", src: "/art-8.jpeg" },
  ];

  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <main id="top" className="min-h-screen bg-black text-white">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-black/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="font-semibold tracking-tight hover:text-white">
            Oreø★
          </a>

          <nav className="flex items-center gap-4 text-sm text-white/80">
            <a href="#portfolio" className="hover:text-white">
              Portafolio
            </a>
            <a href="#about" className="hover:text-white">
              Sobre mí
            </a>
            <a href="#tienda" className="hover:text-white">
              Tienda
            </a>
            <a href="#contacto" className="hover:text-white">
              Contacto
            </a>
          </nav>
        </div>
      </header>

      {/* PORTFOLIO (Hero + Grid) */}
      <section id="portfolio" className="mx-auto max-w-6xl px-6 pt-16 pb-20">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/80">
          <span className="h-2 w-2 rounded-full bg-white/70" />
          Portafolio · Ilustración · Animación
        </div>

        <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-6xl">
          Animación y personajes
          <span className="block text-white/70">con un estilo propio.</span>
        </h1>

        <p className="mt-5 max-w-2xl text-base text-white/70 sm:text-lg">
          Soy una joven artista digital enfocada en diseño de personajes y animación.
          Aquí encontrarás mis ilustraciones, clips y proyectos.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href="#portfolio-grid"
            className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black hover:bg-white/90"
          >
            Ver trabajos
          </a>

          <a
            href="#tienda"
            className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
          >
            Comprar arte digital
          </a>
        </div>

        <div
          id="portfolio-grid"
          className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-3"
        >
          {artworks.map((art) => (
            <div
              key={art.title}
              className="group relative h-52 overflow-hidden rounded-2xl bg-white/10"
            >
              <img
                src={art.src}
                alt={art.title}
                className="h-full w-full cursor-pointer object-cover transition-transform duration-300 group-hover:scale-105"
                onClick={() => setSelectedImage(art.src)}
              />

              <div className="absolute inset-x-0 bottom-0 bg-black/55 px-3 py-2 text-sm">
                {art.title}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="mx-auto max-w-6xl px-6 pb-24">
        <div className="grid gap-10 md:grid-cols-[220px_1fr] md:items-start">
          {/* Avatar */}
          <div className="flex items-start justify-center md:justify-start">
            <div className="h-44 w-44 overflow-hidden rounded-3xl bg-white/10 ring-1 ring-white/10">
              <img
                src="/avatar.jpg"
                alt="Oreø★"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Texto */}
          <div>
            <h2 className="text-3xl font-bold">Sobre mí</h2>

            <p className="mt-4 max-w-3xl text-white/70 text-lg">
              ¡Hola! 🌟 Soy{" "}
              <span className="font-semibold text-white">Oreø★</span>, una artista
              digital de 13 años apasionada por crear personajes, historias y mundos
              a través del arte y la animación.
            </p>

            <p className="mt-4 max-w-3xl text-white/70 text-lg">
              Mi camino como emprendedora comenzó a los 9 años con{" "}
              <span className="text-white">Business Kids</span>. He participado en
              ferias de emprendimiento de mi ciudad y aprendí a compartir mis ideas,
              presentar mis proyectos y seguir mis sueños.
            </p>

            <p className="mt-4 max-w-3xl text-white/70 text-lg">
              Hoy sigo aprendiendo y creando. En esta página podrás ver mis
              ilustraciones, animaciones y proyectos creativos.
            </p>

            {/* Chips */}
            <div className="mt-6 flex flex-wrap gap-2">
              {[
                "🎨 Ilustración digital",
                "✨ Animación de personajes",
                "🎮 Videojuegos (programación)",
                "🏆 Certificación",
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/80"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TIENDA */}
      <section id="tienda" className="mx-auto max-w-6xl px-6 pb-24">
        <h2 className="text-3xl font-bold">Tienda</h2>
        <p className="mt-2 max-w-3xl text-white/70 text-lg">
          Próximamente: wallpapers, stickers y packs digitales. (Aquí luego pondremos
          botones a Gumroad o Ko-fi).
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {[
            { name: "Wallpapers", desc: "Fondos para celular y PC" },
            { name: "Stickers", desc: "Pack digital para apps" },
            { name: "Packs de personajes", desc: "Diseños listos para usar" },
          ].map((p) => (
            <div
              key={p.name}
              className="rounded-2xl border border-white/10 bg-white/5 p-5"
            >
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <p className="mt-2 text-white/70">{p.desc}</p>
              <button
                className="mt-4 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-white/90"
                type="button"
              >
                Ver producto
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="mx-auto max-w-6xl px-6 pb-28">
        <h2 className="text-3xl font-bold">Contacto</h2>
        <p className="mt-2 max-w-3xl text-white/70 text-lg">
          Escríbeme para colaboraciones o comisiones. (Recomendado: contacto
          gestionado por un adulto).
        </p>

        <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6">
          <form className="grid gap-4 sm:grid-cols-2">
            <input
              className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none focus:border-white/25"
              placeholder="Nombre"
            />
            <input
              className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none focus:border-white/25"
              placeholder="Email"
            />
            <textarea
              className="sm:col-span-2 min-h-[120px] rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none focus:border-white/25"
              placeholder="Mensaje"
            />
            <button
              type="button"
              className="sm:col-span-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black hover:bg-white/90"
            >
              Enviar
            </button>
          </form>
        </div>
      </section>

      {/* MODAL */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6"
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={selectedImage}
            alt="Imagen ampliada"
            className="max-h-[90vh] max-w-[90vw] rounded-xl"
          />
        </div>
      )}
    </main>
  );
}