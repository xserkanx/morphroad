"use client";

import React, { ReactNode, useMemo, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const ASSETS = {
  hero: "/assets/morph-road-main-hero.jpg",
  logo: "/assets/morph-road-logo.png",
  caravanLife: "/assets/morph-road-karavan-hayati.jpg",
  seaSports: "/assets/morph-road-su-sporlari.jpg",
  paragliding: "/assets/morph-road-yamac-parasutu.jpg",
  outdoorProducts: "/assets/morph-road-outdoor-urunleri.jpg",
  productLamp: "/assets/product-lamp.jpg",
  productBag: "/assets/product-bag.jpg",
  productMug: "/assets/product-mug.jpg",
  productCap: "/assets/product-cap.jpg",
  productJacket: "/assets/product-jacket.jpg",
  adventureVideo: "/assets/morph-road-night-camp.jpg",
};

const NAV_LINKS = [
  { label: "ANA SAYFA", href: "#home" },
  { label: "HAKKIMIZDA", href: "#hakkimizda" },
  { label: "KARAVAN HAYATI", href: "#karavan" },
  { label: "YOLCULUKLAR", href: "#yolculuklar" },
  { label: "ÜRÜNLER", href: "#urunler" },
  { label: "BLOG", href: "#blog" },
  { label: "İLETİŞİM", href: "#iletisim" },
];

function SvgIcon({ children, className = "h-6 w-6" }: { children: ReactNode; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const Icon = {
  Arrow: ({ className = "h-5 w-5" }) => (
    <SvgIcon className={className}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </SvgIcon>
  ),
  Search: ({ className = "h-5 w-5" }) => (
    <SvgIcon className={className}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </SvgIcon>
  ),
  User: ({ className = "h-5 w-5" }) => (
    <SvgIcon className={className}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
    </SvgIcon>
  ),
  Bag: ({ className = "h-5 w-5" }) => (
    <SvgIcon className={className}>
      <path d="M6 8h12l-1 12H7L6 8Z" />
      <path d="M9 8a3 3 0 0 1 6 0" />
    </SvgIcon>
  ),
  Play: ({ className = "h-8 w-8" }) => (
    <SvgIcon className={className}>
      <path d="M8 5v14l11-7L8 5Z" />
    </SvgIcon>
  ),
  Car: ({ className = "h-8 w-8" }) => (
    <SvgIcon className={className}>
      <path d="M5 16h14" />
      <path d="M7 16l1.4-5h7.2L17 16" />
      <circle cx="8" cy="17" r="2" />
      <circle cx="16" cy="17" r="2" />
    </SvgIcon>
  ),
  Waves: ({ className = "h-8 w-8" }) => (
    <SvgIcon className={className}>
      <path d="M3 8c2 0 2-1.5 4-1.5S9 8 11 8s2-1.5 4-1.5S17 8 21 8" />
      <path d="M3 14c2 0 2-1.5 4-1.5S9 14 11 14s2-1.5 4-1.5S17 14 21 14" />
    </SvgIcon>
  ),
  Paraglider: ({ className = "h-8 w-8" }) => (
    <SvgIcon className={className}>
      <path d="M4 8c4-4 12-4 16 0" />
      <path d="M7 8l5 6 5-6" />
      <circle cx="12" cy="16" r="2" />
      <path d="M12 18v3" />
    </SvgIcon>
  ),
  Rocket: ({ className = "h-8 w-8" }) => (
    <SvgIcon className={className}>
      <path d="M14 4c3 1 5 3 6 6l-7 7-6-6 7-7Z" />
      <path d="M5 19l4-1-3-3-1 4Z" />
      <path d="M14 4 9 9" />
    </SvgIcon>
  ),
  People: ({ className = "h-8 w-8" }) => (
    <SvgIcon className={className}>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20c1-4 3-6 6-6s5 2 6 6" />
      <circle cx="17" cy="9" r="2" />
      <path d="M16 14c2 .5 3.5 2.5 4 6" />
    </SvgIcon>
  ),
  Box: ({ className = "h-7 w-7" }) => (
    <SvgIcon className={className}>
      <path d="M21 8 12 3 3 8l9 5 9-5Z" />
      <path d="M3 8v8l9 5 9-5V8" />
      <path d="M12 13v8" />
    </SvgIcon>
  ),
  Shield: ({ className = "h-7 w-7" }) => (
    <SvgIcon className={className}>
      <path d="M12 3 20 7v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4Z" />
    </SvgIcon>
  ),
  Refresh: ({ className = "h-7 w-7" }) => (
    <SvgIcon className={className}>
      <path d="M20 12a8 8 0 0 0-14-5" />
      <path d="M6 3v4h4" />
      <path d="M4 12a8 8 0 0 0 14 5" />
      <path d="M18 21v-4h-4" />
    </SvgIcon>
  ),
  Headset: ({ className = "h-7 w-7" }) => (
    <SvgIcon className={className}>
      <path d="M4 13a8 8 0 0 1 16 0" />
      <path d="M4 13v4a2 2 0 0 0 2 2h2v-6H4Z" />
      <path d="M20 13v4a2 2 0 0 1-2 2h-2v-6h4Z" />
    </SvgIcon>
  ),
};

function Img({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`${className} bg-[radial-gradient(circle_at_30%_20%,rgba(168,85,247,.35),transparent_35%),linear-gradient(135deg,#1b1027,#09070d_60%,#2b170c)]`}
        aria-label={alt}
      />
    );
  }

  return <img src={src} alt={alt} className={className} onError={() => setFailed(true)} />;
}

function Nav() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-black/60 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.35)]">
      <div className="mx-auto flex max-w-[1680px] items-center justify-between px-5 py-4 lg:px-12">
        <a href="#home" className="flex items-center gap-3" aria-label="Morph Road Ana Sayfa">
          <div className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-2xl border border-white/10 bg-black/50 shadow-[0_0_22px_rgba(168,85,247,0.35)]">
            <Img src={ASSETS.logo} alt="Morph Road Logo" className="h-full w-full object-contain p-1.5" />
          </div>
          <div className="leading-tight">
            <div className="text-base font-black tracking-[0.28em] text-white md:text-lg">MORPH ROAD</div>
            <div className="mt-1 text-[10px] font-semibold text-amber-300/80 md:text-xs">Yolculuk · Dönüşüm · Hikaye</div>
          </div>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-bold text-white/78 lg:flex xl:gap-10">
          {NAV_LINKS.map((item, index) => (
            <a key={item.label} href={item.href} className="relative transition hover:text-white">
              {item.label}
              {index === 0 ? <span className="absolute -bottom-4 left-0 h-0.5 w-full bg-gradient-to-r from-amber-400 to-fuchsia-500" /> : null}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <Icon.Search />
          <Icon.User />
          <div className="relative">
            <Icon.Bag />
            <span className="absolute -right-2 -top-2 grid h-5 w-5 place-items-center rounded-full bg-amber-500 text-xs font-bold text-black">0</span>
          </div>
        </div>
      </div>
    </header>
  );
}

function CategoryIcon({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <div className="flex flex-col items-center gap-3 text-center text-white/90 transition duration-300 hover:-translate-y-1 hover:text-white">
      <div className="text-amber-400 drop-shadow-[0_0_12px_rgba(218,175,55,0.35)]">{icon}</div>
      <span className="text-sm font-bold tracking-wide">{label}</span>
    </div>
  );
}

function SectionTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-300/80">{eyebrow}</p>
        <h2 className="mt-2 text-3xl font-black uppercase tracking-tight md:text-4xl">{title}</h2>
        {text ? <p className="mt-3 max-w-2xl text-white/65">{text}</p> : null}
      </div>
      <div className="h-1 w-16 bg-gradient-to-r from-fuchsia-500 to-amber-400" />
    </div>
  );
}

function FeatureCard({ image, tag, title, text }: { image: string; tag: string; title: string; text: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65 }}
      className="group relative min-h-[230px] overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition-all duration-500 hover:scale-[1.03] hover:border-fuchsia-300/35 hover:shadow-[0_0_40px_rgba(168,85,247,0.25)]"
    >
      <Img src={image} alt={title} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/30 to-transparent" />
      <div className="relative flex h-full min-h-[230px] flex-col justify-end p-7">
        <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-fuchsia-200/85">{tag}</p>
        <h3 className="text-2xl font-black">{title}</h3>
        <p className="mt-2 max-w-[280px] text-sm leading-6 text-white/82">{text}</p>
        <button className="mt-5 grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-black/25 transition group-hover:bg-fuchsia-600" aria-label={`${title} incele`}>
          <Icon.Arrow className="h-4 w-4" />
        </button>
      </div>
    </motion.div>
  );
}

function ProductCard({ image, name, price }: { image: string; name: string; price: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55 }}
      className="group overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] transition-all duration-500 hover:scale-[1.03] hover:border-fuchsia-300/35 hover:shadow-[0_0_35px_rgba(168,85,247,0.22)]"
    >
      <div className="relative h-48 overflow-hidden bg-black/40">
        <Img src={image} alt={name} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
      </div>
      <div className="p-5">
        <h3 className="min-h-[44px] text-sm font-bold uppercase leading-5 text-white/88">{name}</h3>
        <div className="mt-2 flex items-center justify-between">
          <span className="font-black text-white">{price}</span>
          <button className="grid h-9 w-9 place-items-center rounded-full bg-fuchsia-700 transition hover:bg-fuchsia-600" aria-label={`${name} sepete ekle`}>
            <Icon.Bag className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

const products = [
  { image: ASSETS.productLamp, name: "Morph Road Kamp Lambası", price: "₺1.299" },
  { image: ASSETS.productBag, name: "Morph Road Outdoor Sırt Çantası", price: "₺2.499" },
  { image: ASSETS.productMug, name: "Morph Road Paslanmaz Çelik Kupa", price: "₺499" },
  { image: ASSETS.productCap, name: "Morph Road Şapka", price: "₺499" },
  { image: ASSETS.productJacket, name: "Morph Road Softshell Mont", price: "₺2.999" },
];

export default function MorphRoadHome() {
  const { scrollYProgress } = useScroll();
  const heroImageY = useTransform(scrollYProgress, [0, 0.35], [0, -130]);
  const heroTextY = useTransform(scrollYProgress, [0, 0.28], [0, 70]);
  const heroTextOpacity = useTransform(scrollYProgress, [0, 0.22], [1, 0.15]);
  const heroScale = useTransform(scrollYProgress, [0, 0.35], [1, 1.12]);

  const benefits = useMemo(
    () => [
      { icon: <Icon.Box />, title: "Ücretsiz Kargo", text: "1000 TL ve üzeri siparişlerde" },
      { icon: <Icon.Shield />, title: "Güvenli Ödeme", text: "256bit SSL ile korumalı ödeme" },
      { icon: <Icon.Refresh />, title: "Kolay İade", text: "14 gün içinde kolay iade imkanı" },
      { icon: <Icon.Headset />, title: "7/24 Destek", text: "Her zaman yanınızdayız" },
    ],
    []
  );

  return (
    <main id="home" className="min-h-screen bg-[#07060a] text-white">
      <Nav />

      <section className="relative min-h-screen overflow-hidden px-6 pt-28 lg:px-12">
        <motion.div style={{ y: heroImageY, scale: heroScale }} className="absolute inset-0">
          <Img src={ASSETS.hero} alt="Morph Road ana sahne" className="h-full w-full object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/72 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07060a] via-black/10 to-black/45" />

        <div className="relative mx-auto flex max-w-[1680px] flex-col justify-center gap-10 pt-20 lg:min-h-[760px]">
          <motion.div
            style={{ y: heroTextY, opacity: heroTextOpacity }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl"
          >
            <h1 className="max-w-5xl text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl md:text-6xl xl:text-7xl">
              <span className="block xl:inline text-white">Her yol bir hikâye,</span>{" "}
              <span className="block xl:inline bg-gradient-to-r from-fuchsia-300 via-violet-300 to-pink-300 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(168,85,247,0.7)]">
                her durak bir dönüşüm.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-white/85">
              Karada, denizde, havada özgürlüğün izinde. Sınırları aş, hikâyeni yaz.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#deneyimler"
                className="inline-flex items-center justify-center gap-3 rounded-lg bg-gradient-to-r from-fuchsia-700 to-purple-600 px-7 py-4 font-bold shadow-lg shadow-fuchsia-950/40 transition hover:scale-[1.04] hover:shadow-[0_0_34px_rgba(168,85,247,0.45)]"
              >
                Yolculuğu Başlat <Icon.Arrow />
              </a>
              <a
                href="#urunler"
                className="inline-flex items-center justify-center gap-3 rounded-lg border border-amber-400/60 bg-black/25 px-7 py-4 font-bold transition hover:scale-[1.04] hover:bg-white/10 hover:shadow-[0_0_28px_rgba(218,175,55,0.22)]"
              >
                Ürünleri İncele <Icon.Arrow />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-2 grid max-w-xl grid-cols-5 gap-6 text-amber-400 md:max-w-2xl md:gap-8"
          >
            <CategoryIcon icon={<Icon.Car />} label="KARADA" />
            <CategoryIcon icon={<Icon.Waves />} label="DENİZDE" />
            <CategoryIcon icon={<Icon.Paraglider />} label="HAVADA" />
            <CategoryIcon icon={<Icon.Rocket />} label="ÖZGÜRLÜK" />
            <CategoryIcon icon={<Icon.People />} label="YAŞAM" />
          </motion.div>
        </div>
      </section>

      <section id="deneyimler" className="relative -mt-20 px-6 pb-16 lg:px-12">
        <div className="mx-auto grid max-w-[1680px] gap-5 lg:grid-cols-4">
          <FeatureCard image={ASSETS.caravanLife} tag="Karada" title="Karavan Hayatı" text="Özgürlüğü tekerlekler üzerinde yaşa." />
          <FeatureCard image={ASSETS.seaSports} tag="Denizde" title="Su Sporları" text="Adrenalin ve doğayı bir arada yaşa." />
          <FeatureCard image={ASSETS.paragliding} tag="Havada" title="Yamaç Paraşütü" text="Gökyüzünde özgürlüğün en saf hali." />
          <FeatureCard image={ASSETS.outdoorProducts} tag="Ürünler" title="Outdoor Ürünleri" text="Yolculukların için tasarlandı." />
        </div>
      </section>

      <section id="hakkimizda" className="px-6 py-16 lg:px-12">
        <div className="mx-auto max-w-[1680px] rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur md:p-12">
          <SectionTitle
            eyebrow="Morph Road"
            title="Sadece rota değil, bir yaşam markası."
            text="Morph Road; karavan hayatını, su sporlarını, havacılığı ve outdoor ürünlerini aynı hikaye altında birleştiren premium bir mobil yaşam konseptidir."
          />
        </div>
      </section>

      <section id="karavan" className="px-6 py-10 lg:px-12">
        <div className="mx-auto grid max-w-[1680px] gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-3xl border border-white/10 bg-black/30 p-8">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-300/80">Karavan Hayatı</p>
            <h2 className="mt-3 text-4xl font-black uppercase">Mobil ofis, aile alanı ve özgür yaşam.</h2>
            <p className="mt-5 leading-8 text-white/70">Morph Road karavanı; hem aileyle kullanılabilecek hem de içerik üretimi ve uzaktan çalışma için işlevsel bir mobil stüdyo olarak kurgulanır.</p>
          </div>
          <FeatureCard image={ASSETS.caravanLife} tag="Karavan" title="Morph Studio Living" text="Ofis, aile ve outdoor yaşam bir arada." />
        </div>
      </section>

      <section id="yolculuklar" className="px-6 py-10 lg:px-12">
        <div className="mx-auto grid max-w-[1680px] gap-6 md:grid-cols-3">
          <FeatureCard image={ASSETS.caravanLife} tag="Rota 01" title="Trakya’dan Ege’ye" text="İlk yolculuk hikayesi ve rota planı." />
          <FeatureCard image={ASSETS.seaSports} tag="Rota 02" title="Kıyı ve Su" text="Denizle birleşen outdoor deneyimi." />
          <FeatureCard image={ASSETS.paragliding} tag="Rota 03" title="Gökyüzü" text="Yamaç paraşütü ve özgürlük teması." />
        </div>
      </section>

      <section id="urunler" className="px-6 py-16 lg:px-12">
        <div className="mx-auto max-w-[1680px]">
          <div className="mb-6 flex items-end justify-between gap-4">
            <SectionTitle eyebrow="Store" title="Öne Çıkan Ürünler" />
            <a href="#iletisim" className="hidden items-center gap-2 text-sm font-bold uppercase text-amber-400 md:inline-flex">
              Tüm Ürünler <Icon.Arrow className="h-4 w-4" />
            </a>
          </div>

          <div className="grid gap-5 lg:grid-cols-[1fr_440px]">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {products.map((product) => (
                <ProductCard key={product.name} {...product} />
              ))}
            </div>

            <div className="relative min-h-[250px] overflow-hidden rounded-xl border border-white/10 bg-white/[0.04]">
              <Img src={ASSETS.adventureVideo} alt="Yeni maceralar" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <div className="absolute inset-0 grid place-items-center">
                <button className="grid h-20 w-20 place-items-center rounded-full border border-white/50 bg-black/35 backdrop-blur transition hover:scale-105" aria-label="Videoyu izle">
                  <Icon.Play />
                </button>
              </div>
              <div className="relative flex min-h-[250px] flex-col justify-end p-7">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">Yeni Maceralar</p>
                <h3 className="mt-2 text-2xl font-black uppercase">Kaçkarlar’da Bir Gece</h3>
                <p className="mt-1 text-white/75">Yeni videomuzu izleyin!</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="blog" className="px-6 py-16 lg:px-12">
        <div className="mx-auto max-w-[1680px]">
          <SectionTitle eyebrow="Blog" title="Yol hikayeleri ve rehberler" text="SEO için karavan, rota, su sporları ve outdoor yaşam rehberleri burada yayınlanacak." />
          <div className="grid gap-5 md:grid-cols-3">
            {["Karavanla ilk rota nasıl planlanır?", "Karavan içi mobil ofis nasıl kurulur?", "Outdoor marka hikayesi nasıl büyür?"].map((title, index) => (
              <article key={title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition hover:border-fuchsia-300/35">
                <p className="text-sm font-bold text-amber-300/80">0{index + 1} · Rehber</p>
                <h3 className="mt-4 text-2xl font-black">{title}</h3>
                <p className="mt-3 leading-7 text-white/60">Morph Road hikayesini büyütecek SEO uyumlu içerik alanı.</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="iletisim" className="px-6 py-16 lg:px-12">
        <div className="mx-auto grid max-w-[1680px] gap-4 rounded-2xl border border-white/10 bg-gradient-to-r from-purple-950/70 to-black/40 p-6 md:grid-cols-4">
          {benefits.map((item) => (
            <div key={item.title} className="flex items-center gap-4">
              <div className="text-fuchsia-300">{item.icon}</div>
              <div>
                <h4 className="font-bold uppercase">{item.title}</h4>
                <p className="text-sm text-white/60">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
