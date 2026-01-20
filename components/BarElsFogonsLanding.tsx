import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Clock,
  Instagram,
  Music2,
  UtensilsCrossed,
  Sparkles,
  Star,
  Camera,
  Ticket,
  ChevronRight,
} from "lucide-react";

const phoneDisplay = "+34 972 23 65 17";
const phoneTel = "+34972236517";
const address = "Avinguda Sant Narcís, 18, 17005 Girona, España";
const instagramUrl = "https://www.instagram.com/bar_els_fogons/"; // official profile
const instagramEmbeds = [
  "https://www.instagram.com/p/DCNN-fNtgzw/",
  // TODO: add more post/reel URLs as needed
];

function InstagramEmbed({ url }: { url: string }) {
  const normalized = url.endsWith("/") ? url : url + "/";
  const src = normalized + "embed";
  return (
    <div className="rounded-3xl border border-white/10 bg-black/25 overflow-hidden">
      <iframe
        title={url}
        src={src}
        className="w-full h-[520px]"
        loading="lazy"
        allow="encrypted-media; clipboard-write; fullscreen; picture-in-picture"
      />
    </div>
  );
}

const gradients = {
  hero:
    "bg-[radial-gradient(1200px_circle_at_20%_10%,rgba(255,255,255,0.10),transparent_55%),radial-gradient(900px_circle_at_80%_35%,rgba(255,255,255,0.08),transparent_55%),linear-gradient(135deg,#070A12, #0A0F1E 60%, #0B1324)]",
  glass:
    "bg-white/6 border-white/10 shadow-[0_20px_60px_-25px_rgba(0,0,0,0.7)]",
};

function Badge({ icon: Icon, children }: { icon: any; children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm border border-white/10 bg-white/5">
      <Icon className="h-4 w-4 opacity-80" />
      <span className="opacity-90">{children}</span>
    </div>
  );
}

function SectionTitle({ kicker, title, desc }: { kicker: string; title: string; desc?: string }) {
  return (
    <div className="max-w-2xl">
      <div className="text-xs tracking-[0.22em] uppercase text-white/60">{kicker}</div>
      <h2 className="mt-3 text-2xl md:text-3xl font-semibold text-white">{title}</h2>
      {desc ? <p className="mt-3 text-white/70 leading-relaxed">{desc}</p> : null}
    </div>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-white/80">
      {children}
    </span>
  );
}

function CTAButton({ href, children, variant = "primary" }: { href: string; children: React.ReactNode; variant?: "primary" | "ghost" }) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold transition shadow-sm";
  const styles =
    variant === "primary"
      ? "bg-white text-black hover:bg-white/90"
      : "bg-white/5 text-white border border-white/10 hover:bg-white/10";
  return (
    <a href={href} className={`${base} ${styles}`}>
      {children}
      <ChevronRight className="h-4 w-4" />
    </a>
  );
}

const sampleEvents = [
  {
    title: "Viernes a Fuego",
    time: "Cada viernes  21:00",
    note: "DJ + vibra caribeña  entrada libre (según disponibilidad)",
    icon: Music2,
  },
  {
    title: "Domingos de Dominó",
    time: "Domingos  tarde/noche",
    note: "La mesa es familia  ven con tu combo",
    icon: Ticket,
  },
];

const highlights = [
  {
    title: "Sazón dominicana",
    desc: "Platos con cariño, sabor de isla y porciones para compartir.",
    icon: UtensilsCrossed,
  },
  {
    title: "Ambiente de bar",
    desc: "Música, risas y una noche que se siente como en casa.",
    icon: Sparkles,
  },
  {
    title: "En el corazón de Girona",
    desc: "Perfecto para quedar con amigos, celebrar y desconectar.",
    icon: MapPin,
  },
];

const menuTeasers = [
  {
    name: "Tostones crujientes",
    desc: "Doraditos, perfectos para picar y compartir.",
    tag: "Picadera",
    img: "/gallery/tostones.jpg", // TODO
  },
  {
    name: "Chicharrón",
    desc: "Sabor intenso y textura que engancha.",
    tag: "Clásico",
    img: "/gallery/chicharron.jpg", // TODO
  },
  {
    name: "La Bandera",
    desc: "Arroz + habichuelas + proteína  sabor de casa.",
    tag: "Favorito",
    img: "/gallery/bandera.jpg", // TODO
  },
  {
    name: "Arroz marinero (tipo paella)",
    desc: "Mariscos, color y sabor para compartir.",
    tag: "Especial",
    img: "/gallery/arroz-marinero.png", // put your uploaded photo here
  },
  {
    name: "Picadera mixta (tabla)",
    desc: "Embutidos, queso y bocados para picar con la gente.",
    tag: "Para compartir",
    img: "/gallery/picadera-mixta.jpg", // NEW: charcuterie photo
  },
  {
    name: "Batidos tropicales",
    desc: "Frescos, dulces y bien fríos.",
    tag: "Refresh",
    img: "/gallery/batidos.jpg", // TODO
  },
];

export default function BarElsFogonsLanding() {
  const [newsletterEmail, setNewsletterEmail] = useState("");

  const mapLink = useMemo(() => {
    const q = encodeURIComponent(address);
    return `https://www.google.com/maps/search/?api=1&query=${q}`;
  }, []);

  const todayHours = "LunDom  8:0002:30"; // TODO: confirm hours

  return (
    <div className={`min-h-screen text-white ${gradients.hero}`}>
      {/* Top glow */}
      <div className="pointer-events-none fixed inset-0 opacity-30 [background:radial-gradient(800px_circle_at_50%_0%,rgba(255,255,255,0.12),transparent_60%)]" />

      {/* Nav */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-black/20 border-b border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-2xl bg-white/10 border border-white/10 grid place-items-center">
              <span className="font-black tracking-tight">EF</span>
            </div>
            <div className="leading-tight">
              <div className="font-semibold">Bar Els Fogons</div>
              <div className="text-xs text-white/60">Dominicano  Caribeño  Girona</div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm text-white/80">
            <a href="#menu" className="hover:text-white">Menú</a>
            <a href="#eventos" className="hover:text-white">Eventos</a>
            <a href="#galeria" className="hover:text-white">Galería</a>
            <a href="#contacto" className="hover:text-white">Contacto</a>
          </nav>

          <div className="flex items-center gap-2">
            <CTAButton href={`tel:${phoneTel}`} variant="ghost">
              <Phone className="h-4 w-4" />
              Llamar
            </CTAButton>
            <CTAButton href={mapLink}>
              <MapPin className="h-4 w-4" />
              Cómo llegar
            </CTAButton>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-14 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl font-semibold tracking-tight"
            >
              La isla se siente aquí.
              <span className="block text-white/70 mt-3 text-xl md:text-2xl font-medium">
                Sazón dominicano + ambiente de bar en Girona.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="mt-5 text-white/70 leading-relaxed max-w-xl"
            >
              Ven a picar, brindar y compartir. Música, buena vibra y platos clásicos para
              juntarte con tu gente  como en casa.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-7 flex flex-wrap gap-3"
            >
              <Badge icon={Clock}>{todayHours}</Badge>
              <Badge icon={MapPin}>Sant Narcís  Girona</Badge>
              <Badge icon={Star}>Bar con cocina  Caribeño</Badge>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="mt-8 flex flex-col sm:flex-row gap-3"
            >
              <CTAButton href="#menu">
                <UtensilsCrossed className="h-4 w-4" />
                Ver menú destacado
              </CTAButton>
              <CTAButton href={instagramUrl} variant="ghost">
                <Instagram className="h-4 w-4" />
                Ver Instagram
              </CTAButton>
            </motion.div>

            <div className="mt-6 text-xs text-white/50">
              *Tip: ideal para quedadas, cumpleaños y noches con música.
            </div>
          </div>

          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className={`rounded-3xl border ${gradients.glass} overflow-hidden`}
            >
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-white/60">Hoy</div>
                    <div className="text-lg font-semibold">Bienvenidos</div>
                  </div>
                  <div className="flex gap-2">
                    <Pill>Merengue</Pill>
                    <Pill>Dominó</Pill>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  {menuTeasers.slice(0, 4).map((item) => (
                    <div
                      key={item.name}
                      className="rounded-2xl border border-white/10 bg-black/20 overflow-hidden"
                    >
                      <div className="aspect-[4/3] bg-white/5">
                        <img
                          src={item.img}
                          alt={item.name}
                          className="h-full w-full object-cover"
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).style.display = "none";
                          }}
                        />
                      </div>
                      <div className="p-4">
                        <div className="text-xs text-white/60">{item.tag}</div>
                        <div className="mt-1 font-semibold">{item.name}</div>
                        <div className="mt-1 text-sm text-white/70">{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-2xl border border-white/10 bg-black/25 p-4">
                  <div className="flex items-start gap-3">
                    <Camera className="h-5 w-5 mt-0.5 opacity-80" />
                    <div>
                      <div className="font-semibold">Galería</div>
                      <div className="text-sm text-white/70">
                        Sustituye este bloque por 610 fotos reales del local y platos.
                      </div>
                      <div className="mt-3 grid grid-cols-3 gap-2">
                        {[
                          "/gallery/ig-grid-1.png",
              "/gallery/ig-grid-2.png",
              "/gallery/arroz-marinero.png",
              "/gallery/picadera-mixta.jpg",
                          "/gallery/hero-inside-1.jpg",
                          "/gallery/hero-food-2.jpg",
                          "/gallery/hero-event-1.jpg",
                        ].map((src, i) => (
                          <div
                            key={i}
                            className="aspect-[4/3] rounded-xl border border-white/10 bg-white/5 overflow-hidden"
                          >
                            {/* Put the image files in /public/gallery/ */}
                            <img
                              src={src}
                              alt={`Galería ${i + 1}`}
                              className="h-full w-full object-cover"
                              onError={(e) => {
                                // fallback to empty block if the file isn't present yet
                                (e.currentTarget as HTMLImageElement).style.display = "none";
                              }}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-col sm:flex-row gap-2">
                  <CTAButton href={mapLink}>
                    <MapPin className="h-4 w-4" />
                    Ubicación
                  </CTAButton>
                  <CTAButton href={`tel:${phoneTel}`} variant="ghost">
                    <Phone className="h-4 w-4" />
                    Reservas / Info
                  </CTAButton>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {highlights.map((h) => (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className={`rounded-3xl border ${gradients.glass} p-5`}
            >
              <h.icon className="h-6 w-6 opacity-90" />
              <div className="mt-3 font-semibold">{h.title}</div>
              <div className="mt-1 text-sm text-white/70 leading-relaxed">{h.desc}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Menu */}
      <section id="menu" className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionTitle
            kicker="Menú"
            title="Clásicos que no fallan"
            desc="Un vistazo rápido. Si quieres, aquí va un PDF de menú o una carta completa en la web."
          />
          <div className="flex gap-2">
            <CTAButton href={instagramUrl} variant="ghost">
              <Instagram className="h-4 w-4" />
              Ver platos
            </CTAButton>
            <CTAButton href="#contacto">
              <Phone className="h-4 w-4" />
              Llamar
            </CTAButton>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          {menuTeasers.map((item) => (
          <div
            key={item.name}
            className={`rounded-3xl border ${gradients.glass} overflow-hidden`}
          >
            <div className="grid grid-cols-1 sm:grid-cols-12">
              <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto sm:h-full bg-white/5">
                <img
                  src={item.img}
                  alt={item.name}
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display = "none";
                  }}
                />
              </div>
              <div className="sm:col-span-7 p-6">
                <div className="text-xs text-white/60">{item.tag}</div>
                <div className="mt-2 text-lg font-semibold">{item.name}</div>
                <div className="mt-2 text-white/70">{item.desc}</div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Pill>Hecho al momento</Pill>
                  <Pill>Para compartir</Pill>
                </div>
              </div>
            </div>
          </div>
        ))}
        </div>

        <div className="mt-6 text-xs text-white/50">
          *Sustituye los nombres/descriciones por los platos reales del menú del bar.
        </div>
      </section>

      {/* Events */}
      <section id="eventos" className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionTitle
            kicker="Eventos"
            title="Cuando el bar se prende"
            desc="Promos y actividades. Ideal para publicar semanalmente."
          />
          <CTAButton href={instagramUrl} variant="ghost">
            <Instagram className="h-4 w-4" />
            Ver cartelera
          </CTAButton>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          {sampleEvents.map((ev) => (
            <div key={ev.title} className={`rounded-3xl border ${gradients.glass} p-6`}>
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-2xl bg-white/10 border border-white/10 grid place-items-center">
                  <ev.icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-semibold text-lg">{ev.title}</div>
                  <div className="mt-1 text-white/70">{ev.time}</div>
                  <div className="mt-2 text-sm text-white/70">{ev.note}</div>
                  <div className="mt-4 flex gap-2">
                    <Pill>Entrada libre</Pill>
                    <Pill>Ambiente indoor</Pill>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section id="galeria" className="mx-auto max-w-6xl px-4 py-12">
        <SectionTitle
          kicker="Galería"
          title="Fotos que abren el apetito"
          desc="Opción 1: sube fotos al sitio (mejor look). Opción 2: incrusta posts de Instagram (sin descargar)."
        />

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-3">
            {[
              "/gallery/ig-grid-1.png",
              "/gallery/ig-grid-2.png",
              "/gallery/arroz-marinero.png",
              "/gallery/food-2.jpg",
              "/gallery/inside-1.jpg",
              "/gallery/inside-2.jpg",
              "/gallery/event-1.jpg",
              "/gallery/event-2.jpg",
              "/gallery/food-3.jpg",
              "/gallery/food-4.jpg",
              "/gallery/inside-3.jpg",
              "/gallery/inside-4.jpg",
            ].map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35 }}
                className="aspect-[4/3] rounded-3xl border border-white/10 bg-white/5 overflow-hidden"
              >
                <img
                  src={src}
                  alt={`Foto ${i + 1}`}
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display = "none";
                  }}
                />
              </motion.div>
            ))}
          </div>

          <div className="lg:col-span-5 space-y-4">
            {instagramEmbeds.map((url) => (
              <InstagramEmbed key={url} url={url} />
            ))}

            <div className={`rounded-3xl border ${gradients.glass} p-6`}>
              <div className="font-semibold">Cómo dejarlo automático</div>
              <p className="mt-2 text-sm text-white/70 leading-relaxed">
                Si el dueño autoriza, se puede conectar la web a la API oficial de Meta
                (Instagram Graph) para traer las últimas fotos. Alternativa rápida: subir
                imágenes a /public/gallery/ y listo.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Pill>Embed IG</Pill>
                <Pill>Gallery local</Pill>
                <Pill>API oficial (pro)</Pill>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contacto" className="mx-auto max-w-6xl px-4 py-12 pb-16">
        <div className={`rounded-3xl border ${gradients.glass} p-7 md:p-10`}>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-7">
              <SectionTitle
                kicker="Contacto"
                title="Te esperamos"
                desc="Llama, pasa por aquí o síguenos para ver lo que hay hoy."
              />

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 mt-0.5 opacity-80" />
                    <div>
                      <div className="text-sm text-white/60">Teléfono</div>
                      <a className="font-semibold hover:underline" href={`tel:${phoneTel}`}>
                        {phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 mt-0.5 opacity-80" />
                    <div>
                      <div className="text-sm text-white/60">Dirección</div>
                      <a className="font-semibold hover:underline" href={mapLink}>
                        {address}
                      </a>
                    </div>
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 mt-0.5 opacity-80" />
                    <div>
                      <div className="text-sm text-white/60">Horario</div>
                      <div className="font-semibold">{todayHours}</div>
                      <div className="text-xs text-white/50 mt-1">*Confirmar horario real.</div>
                    </div>
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <div className="flex items-start gap-3">
                    <Instagram className="h-5 w-5 mt-0.5 opacity-80" />
                    <div>
                      <div className="text-sm text-white/60">Instagram</div>
                      <a className="font-semibold hover:underline" href={instagramUrl}>
                        @bar_els_fogons
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <CTAButton href={mapLink}>
                  <MapPin className="h-4 w-4" />
                  Abrir mapa
                </CTAButton>
                <CTAButton href={`tel:${phoneTel}`} variant="ghost">
                  <Phone className="h-4 w-4" />
                  Llamar ahora
                </CTAButton>
              </div>
            </div>

            <div className="md:col-span-5">
              <div className="rounded-3xl border border-white/10 bg-black/25 p-6">
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5" />
                  <div className="font-semibold">Mini-campaña (opcional)</div>
                </div>
                <p className="mt-2 text-sm text-white/70 leading-relaxed">
                  Un formulario simple para capturar WhatsApp o email y avisar de eventos:
                  viernes con DJ, promos, y platos especiales.
                </p>

                <label className="mt-4 block text-xs text-white/60">Email</label>
                <input
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="tu@email.com"
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-white/25"
                />
                <button
                  type="button"
                  onClick={() => alert("Demo: conecta esto a Mailchimp/Sendgrid/WhatsApp.")}
                  className="mt-3 w-full rounded-2xl bg-white text-black px-4 py-3 text-sm font-semibold hover:bg-white/90"
                >
                  Quiero enterarme de eventos
                </button>

                <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-xs text-white/60">Copy sugerido</div>
                  <div className="mt-2 text-sm text-white/80">
                    La isla se siente aquí. Ven a compartir sazón dominicano y una vibra que se
                    pega.
                  </div>
                </div>
              </div>

              <div className="mt-4 text-xs text-white/50">
                Entrega ideal para vender: web + QR en el bar + link en Instagram.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black/10">
        <div className="mx-auto max-w-6xl px-4 py-8 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div>
            <div className="font-semibold">Bar Els Fogons</div>
            <div className="text-sm text-white/60">Dominicano  Caribeño  Girona</div>
          </div>
          <div className="text-sm text-white/60">
             {new Date().getFullYear()} Bar Els Fogons  Sitio conceptual
          </div>
        </div>
      </footer>
    </div>
  );
}


/* =========================
   STOCK IMAGE PLACEHOLDERS
   Replace these files later with real photos (same filenames).
   Put them in: /public/gallery/

   Required filenames:
   - ambience-bar.jpg
   - ambience-dining.jpg
   - cocktails.jpg
   - la-bandera.jpg   (arroz + habichuelas rojas + carne guisada)
   - tostones.jpg
   - chicharron-wings.jpg
   - batidos.jpg
   - picadera-mixta.jpg
   - arroz-marinero.jpg  (paella/arroz con mariscos)

   Tip: keep 1600px+ width, JPG, ~80% quality.
========================= */

