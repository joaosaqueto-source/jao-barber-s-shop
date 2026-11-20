"use client"

import Image from "next/image"
import { AnimatePresence, motion, MotionConfig } from "framer-motion"
import {
  ArrowDown,
  ArrowUpRight,
  Camera,
  Clock3,
  MapPin,
  Menu,
  Scissors,
  Star,
  X,
} from "lucide-react"
import { useMemo, useState } from "react"
import { BookingModal } from "@/components/booking-modal"
import {
  barbers,
  galleryCategories,
  galleryItems,
  serviceCategories,
  services,
  type ServiceCategory,
} from "@/lib/barber-data"

type BookingIntent = { service?: string; barber?: string }

const navigation = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Galeria", href: "#galeria" },
  { label: "Barbeiros", href: "#equipe" },
  { label: "Localização", href: "#localizacao" },
]

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <div className="mb-10 flex flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <p className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-amber-400">
          <span className="h-px w-7 bg-amber-500" /> {eyebrow}
        </p>
        <h2 className="font-display text-4xl leading-[1.05] tracking-tight text-[#f6f3ed] sm:text-5xl md:text-6xl">{title}</h2>
      </div>
      {description && <p className="max-w-sm text-sm leading-6 text-white/50 md:pb-1">{description}</p>}
    </div>
  )
}

function Header({ onBook }: { onBook: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#10100f]/90 backdrop-blur-xl">
      <a className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded focus:bg-amber-400 focus:px-4 focus:py-2 focus:text-black" href="#conteudo">
        Pular para o conteúdo
      </a>
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <a href="#inicio" className="group flex items-center gap-3" aria-label="Jão Barber's Shop, início">
          <span className="relative flex size-11 items-center justify-center rounded-full border border-amber-500/50 text-amber-400 transition group-hover:border-amber-400">
            <Scissors size={19} strokeWidth={1.5} aria-hidden="true" />
            <span className="absolute -bottom-1 -right-1 size-2.5 rounded-full border-2 border-[#10100f] bg-amber-400" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg tracking-tight text-[#f4f0e9]">Jão Barber&apos;s</span>
            <span className="mt-1.5 text-[9px] font-semibold uppercase tracking-[0.24em] text-amber-400/80">Shop · São Paulo</span>
          </span>
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className="text-xs font-medium text-white/55 transition hover:text-white focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBook}
            className="hidden min-h-11 items-center gap-2 rounded-full bg-amber-500 px-5 text-xs font-semibold text-[#19140d] transition hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 sm:inline-flex"
          >
            Agendar horário <ArrowUpRight size={15} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((current) => !current)}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="flex size-10 items-center justify-center rounded-full border border-white/10 text-white lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
          >
            {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav id="mobile-navigation" aria-label="Navegação móvel" className="border-t border-white/10 bg-[#141412] px-5 py-4 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-3 text-sm text-white/70 hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-amber-400">
                {item.label}
              </a>
            ))}
            <button type="button" onClick={() => { setMenuOpen(false); onBook() }} className="mt-2 flex min-h-12 items-center justify-center gap-2 rounded-full bg-amber-500 px-4 text-sm font-semibold text-[#19140d]">
              Agendar horário <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          </div>
        </nav>
      )}
    </header>
  )
}

function Hero({ onBook }: { onBook: () => void }) {
  return (
    <section id="inicio" className="relative isolate min-h-[690px] overflow-hidden border-b border-white/[0.06] sm:min-h-[740px]">
      <Image
        src="/images/barbershop-hero.png"
        alt="Barbeiro cuidando de um cliente em uma barbearia de luz quente"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(10,10,9,0.97)_0%,rgba(10,10,9,0.83)_38%,rgba(10,10,9,0.26)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(16,16,15,0.92)_0%,transparent_45%)]" />
      <div className="mx-auto flex min-h-[690px] max-w-7xl flex-col justify-center px-5 pb-20 pt-24 sm:min-h-[740px] sm:px-8 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease: "easeOut" }} className="max-w-3xl">
          <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-black/25 px-3.5 py-2 backdrop-blur-sm">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-50" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/80">Seg a sex · até 20h</span>
          </div>
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-amber-300">Mais que um corte. Um ritual.</p>
          <h1 className="font-display text-5xl leading-[0.98] tracking-[-0.04em] text-[#f7f3ec] sm:text-7xl md:text-8xl">
            Estilo clássico,<br />
            <span className="text-amber-400">precisão moderna.</span>
          </h1>
          <p className="mt-6 max-w-lg text-sm leading-7 text-white/65 sm:text-base">
            Cortes com personalidade, barba na navalha e aquele tempo só seu. Tradição de barbearia, feita para o seu ritmo.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={onBook} className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-amber-500 px-7 text-sm font-semibold text-[#1a140c] transition hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300">
              Agendar horário <ArrowUpRight size={17} aria-hidden="true" />
            </button>
            <a href="#galeria" className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-white/25 bg-white/[0.04] px-7 text-sm font-medium text-white transition hover:border-white/50 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">
              Explorar galeria <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
        </motion.div>
        <div className="mt-auto flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/15 pt-5 text-[10px] font-medium uppercase tracking-[0.14em] text-white/55 sm:absolute sm:bottom-8 sm:right-12 sm:mt-0 sm:border-0 sm:pt-0">
          <span className="inline-flex items-center gap-2"><Star size={13} className="text-amber-400" fill="currentColor" aria-hidden="true" /> Cuidado em cada detalhe</span>
          <span className="hidden h-4 w-px bg-white/20 sm:block" />
          <span>Pinheiros · São Paulo</span>
        </div>
      </div>
    </section>
  )
}

function ServicesSection({ onBook }: { onBook: (intent?: BookingIntent) => void }) {
  const [category, setCategory] = useState<ServiceCategory>("cabelo")
  const visibleServices = services.filter((item) => item.category === category)

  return (
    <section id="servicos" className="scroll-mt-20 bg-[#10100f] px-5 py-24 sm:px-8 sm:py-28 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Nosso menu" title="O cuidado certo, no seu tempo." description="Um bom corte começa com uma boa conversa. Escolha seu ritual e deixe o resto com a gente." />
        <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Categorias de serviços">
          {serviceCategories.map((item) => (
            <button
              key={item.id}
              role="tab"
              aria-selected={category === item.id}
              type="button"
              onClick={() => setCategory(item.id)}
              className={`min-h-10 rounded-full border px-5 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 ${category === item.id ? "border-amber-500 bg-amber-500 text-[#18130b]" : "border-white/10 text-white/55 hover:border-white/30 hover:text-white"}`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="grid gap-x-12 md:grid-cols-2">
          {visibleServices.map((item, index) => (
            <motion.article key={item.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28, delay: index * 0.04 }} className="group border-t border-white/10 py-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl text-[#f1eee7] transition group-hover:text-amber-300">{item.name}</h3>
                  <p className="mt-1.5 text-xs text-white/45">{item.description}</p>
                </div>
                <span className="shrink-0 text-sm font-semibold text-amber-300">{item.price}</span>
              </div>
              <div className="mt-5 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.12em] text-white/40"><Clock3 size={13} aria-hidden="true" /> {item.duration}</span>
                <button type="button" onClick={() => onBook({ service: item.id })} className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold text-white/75 transition hover:bg-white/5 hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">
                  Agendar <ArrowUpRight size={14} aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
        <p className="mt-7 text-[10px] text-white/35">Valores demonstrativos. Consulte disponibilidade ao agendar.</p>
      </div>
    </section>
  )
}

function GallerySection({ onBook }: { onBook: (intent?: BookingIntent) => void }) {
  const [category, setCategory] = useState<(typeof galleryCategories)[number]>("Todos")
  const [activeImage, setActiveImage] = useState<(typeof galleryItems)[number] | null>(null)
  const visibleItems = useMemo(() => category === "Todos" ? galleryItems : galleryItems.filter((item) => item.category === category), [category])

  return (
    <section id="galeria" className="scroll-mt-20 border-y border-white/[0.06] bg-[#151513] px-5 py-24 sm:px-8 sm:py-28 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Inspire-se" title="Galeria de estilos" description="Ideias de corte e acabamento para chegar na cadeira já sabendo o que te faz sentir bem." />
        <div className="mb-7 flex flex-wrap gap-2" role="tablist" aria-label="Filtrar galeria por categoria">
          {galleryCategories.map((item) => (
            <button key={item} type="button" role="tab" aria-selected={category === item} onClick={() => setCategory(item)} className={`min-h-10 shrink-0 rounded-full border px-4 text-[11px] font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 ${category === item ? "border-amber-500/60 bg-amber-500/10 text-amber-300" : "border-white/10 text-white/50 hover:border-white/25 hover:text-white"}`}>
              {item}
            </button>
          ))}
        </div>
        <div className="grid auto-rows-[220px] grid-cols-1 gap-3 sm:auto-rows-[240px] sm:grid-cols-2 md:grid-cols-4">
          {visibleItems.map((item, index) => {
            const isFeatured = category === "Todos" && item.featured
            return (
              <motion.button
                key={item.id}
                type="button"
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25, delay: Math.min(index * 0.03, 0.12) }}
                onClick={() => setActiveImage(item)}
                aria-label={`Ver foto: ${item.title}, por ${item.barber}`}
                className={`group relative isolate overflow-hidden rounded-2xl bg-[#24231f] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400 ${isFeatured ? "md:col-span-2 md:row-span-2" : ""}`}
              >
                <Image src={item.image} alt={item.alt} fill sizes={isFeatured ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 100vw"} className="-z-20 object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/10 to-black/5 transition group-hover:from-black/95" />
                <span className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full border border-white/25 bg-black/25 text-white opacity-0 backdrop-blur-sm transition group-hover:opacity-100 group-focus-visible:opacity-100">
                  <ArrowUpRight size={16} aria-hidden="true" />
                </span>
                <span className="absolute inset-x-0 bottom-0 p-5">
                  <span className="mb-2 block text-[9px] font-semibold uppercase tracking-[0.2em] text-amber-300">{item.category}</span>
                  <span className="block font-display text-xl text-white sm:text-2xl">{item.title}</span>
                  <span className="mt-1.5 block text-[10px] text-white/60">por {item.barber}</span>
                </span>
              </motion.button>
            )
          })}
        </div>
      </div>

      <AnimatePresence>
        {activeImage && (
          <motion.div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveImage(null) }}>
            <motion.div role="dialog" aria-modal="true" aria-label={`Foto: ${activeImage.title}`} className="relative grid w-full max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-[#171715] md:grid-cols-[1.2fr_0.8fr]" initial={{ y: 16, scale: 0.98 }} animate={{ y: 0, scale: 1 }} exit={{ y: 12, scale: 0.98 }}>
              <div className="relative min-h-[320px] bg-black sm:min-h-[480px]">
                <Image src={activeImage.image} alt={activeImage.alt} fill sizes="(min-width: 768px) 60vw, 100vw" className="object-contain" />
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-9">
                <button type="button" onClick={() => setActiveImage(null)} aria-label="Fechar foto" className="absolute right-4 top-4 z-10 flex size-10 items-center justify-center rounded-full border border-white/15 bg-black/30 text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-amber-400">
                  <X size={18} aria-hidden="true" />
                </button>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-300">{activeImage.category}</p>
                <h3 className="mt-3 font-display text-3xl sm:text-4xl">{activeImage.title}</h3>
                <p className="mt-3 text-sm text-white/55">Um trabalho de {activeImage.barber}, feito com tempo, técnica e atenção aos detalhes.</p>
                <button type="button" onClick={() => { setActiveImage(null); onBook({ service: activeImage.service }) }} className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-amber-500 px-5 text-sm font-semibold text-[#19140d] transition hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300">
                  Agendar este estilo <ArrowUpRight size={16} aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

function TeamSection({ onBook }: { onBook: (intent?: BookingIntent) => void }) {
  return (
    <section id="equipe" className="scroll-mt-20 bg-[#10100f] px-5 py-24 sm:px-8 sm:py-28 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Quem faz acontecer" title="Mãos experientes. Conversa boa." description="Cada barbeiro tem seu jeito. O que não muda é o cuidado com o seu." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {barbers.map((barber, index) => (
            <motion.article key={barber.id} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.4, delay: index * 0.08 }} className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-[#181816]">
              <div className="relative aspect-[4/4.3] overflow-hidden bg-[#24231f]">
                <Image src={barber.image} alt={`Retrato de ${barber.name}, barbeiro da equipe`} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#181816] via-transparent to-transparent" />
                <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/30 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-white/80 backdrop-blur-sm">{barber.experience}</span>
              </div>
              <div className="px-5 pb-5 pt-1">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-amber-400">{barber.specialty}</p>
                <div className="mt-2 flex items-center justify-between gap-3">
                  <h3 className="font-display text-2xl">{barber.name}</h3>
                  <button type="button" onClick={() => onBook({ barber: barber.id })} aria-label={`Agendar com ${barber.name}`} className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-amber-400 hover:bg-amber-400 hover:text-[#17130c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

function LocationSection() {
  return (
    <section id="localizacao" className="scroll-mt-20 border-t border-white/[0.06] bg-[#151513] px-5 py-24 sm:px-8 sm:py-28 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Chega mais" title="Seu lugar na cadeira está aqui." description="No coração de Pinheiros, com café passado e tempo reservado para você." />
        <div className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#1a1a18] p-6 sm:p-8">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-400">Visite a barbearia</p>
              <address className="mt-4 not-italic">
                <p className="font-display text-2xl leading-snug">Rua dos Pinheiros, 420<br />Pinheiros, São Paulo — SP</p>
              </address>
              <a href="https://www.google.com/maps/search/?api=1&query=Rua+dos+Pinheiros+420+S%C3%A3o+Paulo" target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-amber-300 transition hover:text-amber-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400">
                Abrir no mapa <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
            <div className="mt-10 border-t border-white/10 pt-6">
              <h3 className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45">Horários de funcionamento</h3>
              <dl className="flex flex-col gap-3 text-xs">
                <div className="flex justify-between gap-4"><dt className="text-white/55">Segunda a sexta</dt><dd className="text-white/85">09h – 20h</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-white/55">Sábado</dt><dd className="text-white/85">09h – 18h</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-white/55">Domingo</dt><dd className="text-white/40">Fechado</dd></div>
              </dl>
            </div>
          </div>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Rua+dos+Pinheiros+420+S%C3%A3o+Paulo"
            target="_blank"
            rel="noreferrer"
            aria-label="Abrir localização da Jão Barber's Shop no Google Maps"
            className="group relative flex min-h-[350px] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#24241f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400 sm:min-h-[450px]"
          >
            <div aria-hidden="true" className="absolute inset-0 opacity-50">
              <div className="absolute inset-0 bg-[linear-gradient(30deg,transparent_47%,rgba(255,255,255,0.09)_48%,rgba(255,255,255,0.09)_50%,transparent_51%),linear-gradient(145deg,transparent_42%,rgba(255,255,255,0.07)_43%,rgba(255,255,255,0.07)_46%,transparent_47%),linear-gradient(90deg,transparent_48%,rgba(255,255,255,0.06)_49%,rgba(255,255,255,0.06)_51%,transparent_52%)] bg-[size:150px_130px]" />
              <div className="absolute left-[17%] top-[12%] h-[88%] w-3 rotate-[28deg] rounded-full bg-[#38382f]" />
              <div className="absolute left-[59%] top-[-10%] h-[125%] w-2.5 rotate-[28deg] rounded-full bg-[#38382f]" />
              <div className="absolute left-[-10%] top-[55%] h-2.5 w-[125%] rotate-[-13deg] rounded-full bg-[#38382f]" />
              <div className="absolute left-[-5%] top-[23%] h-2 w-[115%] rotate-[11deg] rounded-full bg-[#38382f]" />
              <span className="absolute left-[34%] top-[30%] size-28 rounded-full border border-amber-400/10 bg-amber-400/[0.03]" />
              <span className="absolute left-[67%] top-[67%] size-20 rounded-full border border-white/[0.05] bg-white/[0.02]" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-b from-[#12120f]/10 via-transparent to-[#12120f]/70" />
            <div className="relative m-auto flex flex-col items-center text-center">
              <span className="flex size-14 items-center justify-center rounded-full border border-amber-400/50 bg-[#151513]/80 text-amber-300 shadow-[0_0_40px_rgba(245,158,11,0.12)] transition group-hover:-translate-y-1">
                <MapPin size={22} aria-hidden="true" />
              </span>
              <span className="mt-4 rounded-full border border-white/10 bg-[#141412]/80 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/80 backdrop-blur-sm">Pinheiros · São Paulo</span>
              <span className="mt-2 text-[9px] text-white/40">Mapa ilustrativo · toque para abrir no Google Maps</span>
            </div>
            <span className="absolute bottom-5 right-5 flex size-10 items-center justify-center rounded-full border border-white/15 bg-black/25 text-white/80 transition group-hover:border-amber-400/50 group-hover:text-amber-300">
              <ArrowUpRight size={17} aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}

function Footer({ onBook }: { onBook: () => void }) {
  return (
    <footer className="bg-[#10100f] px-5 pb-7 pt-16 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-10 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-amber-400">O próximo capítulo começa na cadeira.</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl">Bora renovar?</h2>
          </div>
          <button type="button" onClick={onBook} className="inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-full bg-amber-500 px-6 text-sm font-semibold text-[#19140d] transition hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 md:self-auto">
            Agendar horário <ArrowUpRight size={16} aria-hidden="true" />
          </button>
        </div>
        <p className="border-b border-white/10 py-4 text-[10px] leading-5 text-white/40">Imagens, equipe, preços, endereço e contatos são demonstrativos; substitua pelos dados reais antes de publicar.</p>
        <div className="flex flex-col gap-6 py-7 sm:flex-row sm:items-center sm:justify-between">
          <a href="#inicio" className="font-display text-xl text-[#f4f0e9]">Jão Barber&apos;s Shop</a>
          <p className="text-[10px] text-white/40">© {new Date().getFullYear()} Jão Barber&apos;s Shop. Todos os direitos reservados.</p>
          <div className="flex items-center gap-3">
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram" className="flex size-10 items-center justify-center rounded-full border border-white/10 text-white/60 transition hover:border-amber-400/50 hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"><Camera size={16} aria-hidden="true" /></a>
            <a href="https://wa.me/5511999999999" target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/10 px-4 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/60 transition hover:border-amber-400/50 hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">WhatsApp <ArrowUpRight size={13} aria-hidden="true" /></a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export function BarbershopLanding() {
  const [bookingOpen, setBookingOpen] = useState(false)
  const [bookingIntent, setBookingIntent] = useState<BookingIntent>({})

  function openBooking(intent: BookingIntent = {}) {
    setBookingIntent(intent)
    setBookingOpen(true)
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#10100f] text-[#f4f0e9]">
        <Header onBook={() => openBooking()} />
        <main id="conteudo">
          <Hero onBook={() => openBooking()} />
          <ServicesSection onBook={openBooking} />
          <GallerySection onBook={openBooking} />
          <TeamSection onBook={openBooking} />
          <LocationSection />
        </main>
        <Footer onBook={() => openBooking()} />
        <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} initialService={bookingIntent.service} initialBarber={bookingIntent.barber} />
      </div>
    </MotionConfig>
  )
}
