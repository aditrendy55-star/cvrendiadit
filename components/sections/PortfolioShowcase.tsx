"use client";

import Image from "next/image";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Images,
  LayoutGrid,
  List,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import DrawingsCoverflow from "@/components/sections/DrawingsCoverflow";
import { PROJECT_CARD_SLOTS } from "@/components/sections/portfolioData";

type TabKey = "drawings" | "digital" | "achievement";

type DrawingItem = {
  title: string;
  meta: string;
  image: string;
  alt: string;
};

type ShowcaseItemContent = {
  title: string;
  meta: string;
  tag?: string;
  date?: string;
  image: string;
  alt: string;
  description: string;
  bullets: string[];
};

type ShowcaseItem = ShowcaseItemContent &
  (
    | {
        type: "gallery";
        galleryImages: { src: string; alt: string }[];
        href?: never;
      }
    | {
        type?: "link";
        href?: string;
        galleryImages?: never;
      }
  );

type LayoutMode = "list" | "cards";

const TABS: { key: TabKey; label: string }[] = [
  { key: "drawings", label: "Drawings" },
  { key: "digital", label: "Proyek Digital" },
  { key: "achievement", label: "Achievement" },
];

const DRAWINGS: DrawingItem[] = [
  {
    title: "Gambar Kerja 2D",
    meta: "AutoCAD · Skala 1:100",
    image: "/placeholders/drawing-01.svg",
    alt: "Contoh gambar kerja 2D AutoCAD (placeholder)",
  },
  {
    title: "Denah & Tampang",
    meta: "DED · Gambar Bangunan",
    image: "/placeholders/drawing-02.svg",
    alt: "Contoh gambar denah dan tampang (placeholder)",
  },
  {
    title: "Pemodelan 3D",
    meta: "SketchUp · Visualisasi",
    image: "/placeholders/drawing-03.svg",
    alt: "Contoh visualisasi 3D SketchUp (placeholder)",
  },
];

function createDesignGalleryImages(folder: string, subject: string, count: number) {
  return Array.from({ length: count }, (_, index) => {
    const imageNumber = String(index + 1).padStart(2, "0");

    return {
      src: `/portfolio/${folder}/${imageNumber}.webp`,
      alt: `Desain grafis ${subject} ${imageNumber}`,
    };
  });
}

const IAGARAGE_DESIGNS = createDesignGalleryImages(
  "desain-grafis-iagarage",
  "IAGARAGE Carwash",
  18,
);
const RM_PAGARUYUNG_DESIGNS = createDesignGalleryImages(
  "desain-grafis-rm-pagaruyung",
  "RM Pagaruyung",
  3,
);
const NASGOR_RANTAU_DESIGNS = createDesignGalleryImages(
  "desain-grafis-nasgor-rantau",
  "Nasgor Rantau",
  6,
);
const DOMITE_CAFE_DESIGNS = createDesignGalleryImages(
  "desain-grafis-domite-cafe",
  "Domite Cafe",
  8,
);

const DIGITAL_PROJECTS: ShowcaseItem[] = [
  {
    title: "Website IAGARAGE Carwash",
    meta: "Website · Frontend",
    tag: "E-Commerce & Operations",
    date: "Jan 2026",
    image: "/portfolio-iagarage-before-after.webp",
    alt: "Tampilan website IAGARAGE Carwash",
    description: "Merancang UI/UX dan mengembangkan website IAGARAGE Carwash dengan halaman produk, informasi franchise dan distributor, artikel, layanan, serta sistem kasir POS.",
    bullets: ["Perancangan UI/UX serta pengembangan halaman produk, franchise/distributor, artikel, layanan, dan kasir POS"],
    href: "https://iagarage.id/",
  },
  {
    title: "Lampung NEW",
    meta: "Website · Jelajah Lampung",
    tag: "Pariwisata & Konten",
    date: "2025",
    image: "/portfolio-lampungnew.webp",
    alt: "Tampilan beranda website Lampung NEW",
    description: "Platform eksplorasi destinasi, cerita lokal, dan panduan perjalanan Lampung.",
    bullets: ["Pencarian destinasi lokal, cerita, dan rencana perjalanan"],
    href: "https://www.lampungnew.com/",
  },
  {
    title: "MeRantau",
    meta: "Web App · Estimasi Biaya Hidup",
    tag: "Budgeting",
    date: "2026",
    image: "/portfolio-merantau-six.webp",
    alt: "Tampilan website estimasi biaya hidup di rantau",
    description: "Website untuk membantu calon perantau memperkirakan biaya hidup di kota tujuan, termasuk kebutuhan makan, tempat tinggal, dan transportasi.",
    bullets: ["Perbandingan biaya makan, sewa, dan transportasi antar kota"],
    href: "https://merantau-six.vercel.app/",
  },
  {
    title: "Manajemen Keuangan Roti Bakar",
    meta: "Dashboard · Sistem Keuangan",
    tag: "Dashboard Operasional",
    date: "2026",
    image: "/portfolio-manajemen-keuangan.webp",
    alt: "Tampilan dashboard sistem keuangan Roti Bakar",
    description: "Dashboard sistem keuangan Roti Bakar untuk memantau aktivitas dan operasional usaha.",
    bullets: ["Pengelolaan sesi, keuangan, produk, bahan, dan laporan"],
    href: "https://manajemen-keuangan-ruddy.vercel.app/dashboard",
  },
  {
    title: "Kembang Lampung",
    meta: "Website · Toko Online",
    tag: "E-Commerce",
    date: "2026",
    image: "/portfolio-kembang-lampung.webp",
    alt: "Tampilan website toko Kembang Lampung",
    description: "Website toko Kembang Lampung dengan katalog produk dan pengalaman belanja online.",
    bullets: ["Katalog produk, cerita brand, dan fitur keranjang belanja"],
    href: "https://kembanglampung.vercel.app/",
  },
  {
    title: "Lakopi Dummy Caffe",
    meta: "Website · Profil Kafe",
    tag: "Website UMKM",
    date: "2026",
    image: "/portfolio-lakopi.webp",
    alt: "Tampilan website Lakopi",
    description: "Website demo kafe Lakopi yang menampilkan menu, galeri, ulasan, dan informasi lokasi.",
    bullets: ["Profil kafe, menu, galeri, ulasan, dan informasi lokasi"],
    href: "https://lakopidummycaffe.vercel.app/",
  },
  {
    title: "Kalkulator Fee Shopee & TikTok",
    meta: "Spreadsheet · E-Commerce",
    tag: "Kalkulator Harga & Fee",
    date: "2026",
    image: "/portfolio-spreadsheet-shopee-tiktok.webp",
    alt: "Spreadsheet kalkulator harga, fee marketplace, dan pendapatan bersih",
    description: "Spreadsheet e-commerce untuk menghitung harga jual, fee admin dan affiliate, biaya flat, serta pendapatan bersih di Shopee dan TikTok Shop.",
    bullets: ["Kalkulator harga jual dan pendapatan bersih dengan perhitungan fee marketplace"],
    href: "https://docs.google.com/spreadsheets/d/1Fz24JrA6IxOh22AC7ynFL0Ti7R6QEvBrPMVn1VNM4y4/edit?usp=sharing",
    type: "link",
  },
  {
    title: "Konten Media Sosial Lampung NEW",
    meta: "TikTok · Konten Wisata",
    tag: "Pengelolaan Media Sosial",
    date: "2026",
    image: "/portfolio-lampungnew-tiktok.webp",
    alt: "Konten TikTok Lampung NEW tentang Pantai Muntun",
    description: "Berperan dalam perencanaan konten serta penyuntingan video wisata untuk publikasi di akun TikTok Lampung NEW.",
    bullets: ["Perencanaan konten dan editing video TikTok Lampung NEW"],
    href: "https://www.tiktok.com/@lampungnew_/video/7600926590129720584?is_from_webapp=1&sender_device=pc&web_id=7689520088374445576",
  },
  {
    title: "Pengelolaan Media Sosial Domite Cafe & Resto",
    meta: "Instagram · Manajemen Media Sosial",
    tag: "Pengelolaan Media Sosial",
    date: "2026",
    image: "/portfolio-domite-instagram.webp",
    alt: "Tampilan profil Instagram Domite Cafe and Resto",
    description: "Pengelolaan media sosial Domite Cafe & Resto untuk menampilkan menu, suasana, dan informasi usaha.",
    bullets: ["Pengelolaan dan publikasi konten Instagram Domite Cafe & Resto"],
    href: "https://www.instagram.com/domitecafeandresto/",
  },
  {
    title: "Pengelolaan Media Sosial IAGARAGE Official & Otomotif Care",
    meta: "Instagram · TikTok · Facebook",
    tag: "Pengelolaan Media Sosial",
    date: "2026",
    image: "/portfolio-iagarage-social.webp",
    alt: "Tampilan profil Instagram IAGARAGE Official",
    description: "Mengelola konten media sosial IAGARAGE Official dan IAGARAGE Otomotif Care di Instagram, TikTok, dan Facebook, serta turut berperan dalam perencanaan konten dan sebagai talent pendukung.",
    bullets: ["Pengelolaan media sosial, perencanaan konten, dan kontribusi sebagai talent pendukung"],
    href: "https://www.instagram.com/iagarageofficial/",
  },
  {
    title: "Pengelolaan Media Sosial CepotTech",
    meta: "Instagram · TikTok · Facebook",
    tag: "Startup Digital",
    date: "2025",
    image: "/portfolio-cepotech-social.webp",
    alt: "Tampilan profil TikTok CepotTech",
    description: "Turut merintis startup digital CepotTech sekaligus mengelola kehadiran brand di Instagram, TikTok, dan Facebook melalui perencanaan serta publikasi konten.",
    bullets: ["Perintisan brand startup digital dan pengelolaan konten di tiga platform media sosial"],
    href: "https://www.tiktok.com/@cepottech.id/video/7598990918590483719?is_from_webapp=1&sender_device=pc&web_id=7689520088374445576",
  },
  {
    title: "Mengelola Medsos dan Ads Luyu Palembang",
    meta: "Instagram · TikTok · Facebook · Meta Ads",
    tag: "Pengelolaan Media Sosial & Iklan",
    date: "2026",
    image: "/portfolio-luyu-palembang.webp",
    alt: "Materi promosi Luyu Palembang untuk wheel loader",
    description: "Mengelola kehadiran Luyu Palembang di Instagram, TikTok, dan Facebook, sekaligus merancang serta menjalankan Meta Ads untuk memperluas jangkauan promosi produk.",
    bullets: ["Pengelolaan konten media sosial dan kampanye Meta Ads Luyu Palembang"],
    href: "https://www.tiktok.com/@luyumachinery.palembang?is_from_webapp=1&sender_device=pc",
  },
  {
    title: "Pengelolaan Meta Ads IAGARAGE",
    meta: "Meta Ads · Facebook",
    tag: "Iklan Digital",
    date: "2026",
    image: "/portfolio-iagarage-meta-ads.webp",
    alt: "Tampilan dashboard Meta Ads Manager IAGARAGE",
    description: "Mengelola Meta Ads untuk dua akun Facebook: IAGARAGE Detailing dan IAGARAGE Otomotif Care, termasuk promosi produk Otomotif Care.",
    bullets: ["Pengelolaan iklan Facebook untuk kedua akun dan produk IAGARAGE Otomotif Care"],
  },
  {
    title: "Desain Grafis IAGARAGE Carwash",
    meta: "Desain Grafis · IAGARAGE Carwash",
    tag: "Desain Grafis",
    date: "2026",
    image: IAGARAGE_DESIGNS[0].src,
    alt: IAGARAGE_DESIGNS[0].alt,
    description: "Ragam materi visual promosi IAGARAGE Carwash, dari desain produk hingga konten informatif yang memperkuat identitas brand.",
    bullets: ["Desain produk dan materi promosi IAGARAGE Carwash"],
    type: "gallery",
    galleryImages: IAGARAGE_DESIGNS,
  },
  {
    title: "Desain Grafis RM Pagaruyung",
    meta: "Desain Grafis · RM Pagaruyung",
    tag: "Desain Grafis",
    date: "2026",
    image: RM_PAGARUYUNG_DESIGNS[0].src,
    alt: RM_PAGARUYUNG_DESIGNS[0].alt,
    description: "Koleksi desain visual RM Pagaruyung yang menampilkan menu dan materi promosi dengan nuansa khas rumah makan Padang.",
    bullets: ["Desain menu dan materi promosi RM Pagaruyung"],
    type: "gallery",
    galleryImages: RM_PAGARUYUNG_DESIGNS,
  },
  {
    title: "Desain Grafis Nasgor Rantau",
    meta: "Desain Grafis · Nasgor Rantau",
    tag: "Desain Grafis",
    date: "2026",
    image: NASGOR_RANTAU_DESIGNS[0].src,
    alt: NASGOR_RANTAU_DESIGNS[0].alt,
    description: "Beragam desain promosi Nasgor Rantau, mulai dari identitas brand dan materi menu hingga kebutuhan visual di lokasi usaha.",
    bullets: ["Identitas brand, menu, dan materi promosi Nasgor Rantau"],
    type: "gallery",
    galleryImages: NASGOR_RANTAU_DESIGNS,
  },
  {
    title: "Desain Grafis Domite Cafe",
    meta: "Desain Grafis · Domite Cafe",
    tag: "Desain Grafis",
    date: "2026",
    image: DOMITE_CAFE_DESIGNS[0].src,
    alt: DOMITE_CAFE_DESIGNS[0].alt,
    description: "Materi visual Domite Cafe yang memadukan promosi menu dan informasi pelanggan untuk mendukung komunikasi brand.",
    bullets: ["Konten promosi menu dan informasi Domite Cafe"],
    type: "gallery",
    galleryImages: DOMITE_CAFE_DESIGNS,
  },
];

const ACHIEVEMENTS: ShowcaseItem[] = PROJECT_CARD_SLOTS.map((card) => ({
  title: card.org,
  meta: `${card.category} · ${card.period}`,
  image: card.image,
  alt: `Dokumentasi ${card.org} (placeholder)`,
  description: card.role,
  bullets: card.bullets,
}));

const SHOWCASE_ITEMS: Record<Exclude<TabKey, "drawings">, ShowcaseItem[]> = {
  digital: DIGITAL_PROJECTS,
  achievement: ACHIEVEMENTS,
};

function DigitalProjectGallery({ items }: { items: ShowcaseItem[] }) {
  const reduceMotion = useReducedMotion();
  const [columnCount, setColumnCount] = useState(1);
  const [activeGallery, setActiveGallery] = useState<ShowcaseItem | null>(null);
  const galleryTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!activeGallery) galleryTriggerRef.current?.focus();
  }, [activeGallery]);

  useEffect(() => {
    const tabletQuery = window.matchMedia("(min-width: 640px)");
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const updateColumnCount = () => {
      setColumnCount(desktopQuery.matches ? 3 : tabletQuery.matches ? 2 : 1);
    };

    updateColumnCount();
    tabletQuery.addEventListener("change", updateColumnCount);
    desktopQuery.addEventListener("change", updateColumnCount);

    return () => {
      tabletQuery.removeEventListener("change", updateColumnCount);
      desktopQuery.removeEventListener("change", updateColumnCount);
    };
  }, []);

  const columns = Array.from({ length: columnCount }, (_, columnIndex) =>
    items
      .map((item, index) => ({ item, index }))
      .filter(({ index }) => index % columnCount === columnIndex),
  );

  return (
    <div
      role="list"
      aria-label="Daftar proyek digital"
      className="pf-project-gallery h-full min-h-0 min-w-0 overflow-y-auto p-1"
      style={{ gridTemplateColumns: `repeat(${columnCount}, minmax(0, 1fr))` }}
    >
      {columns.map((column, columnIndex) => (
        <div
          className="pf-project-gallery-column"
          key={`column-${columnIndex}`}
          role="presentation"
        >
          {column.map(({ item, index }) => (
            <motion.article
              key={`${item.title}-${index}`}
              role="listitem"
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: reduceMotion ? 0 : 0.3,
                delay: reduceMotion ? 0 : Math.min(index * 0.035, 0.2),
                ease: "easeOut",
              }}
              className={`pf-project-card pf-project-card--${index % 4 === 0 ? "tall" : index % 4 === 2 ? "short" : "medium"} group`}
            >
              <div className="pf-project-card-image relative overflow-hidden bg-zinc-900">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 28vw, (min-width: 640px) 44vw, 88vw"
                  className="object-cover saturate-[0.82] transition-[filter,transform] duration-500 group-hover:scale-[1.03] group-hover:saturate-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/5" />
                <div className="absolute inset-x-4 bottom-4 sm:inset-x-5 sm:bottom-5">
                  <h3 className="text-base font-semibold leading-snug tracking-tight text-white sm:text-lg">
                    {item.title}
                  </h3>
                </div>
                {item.type === "gallery" ? (
                  <button
                    type="button"
                    aria-label={`Buka galeri ${item.title}`}
                    onClick={(event) => {
                      galleryTriggerRef.current = event.currentTarget;
                      setActiveGallery(item);
                    }}
                    className="absolute inset-0 z-[3] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-accent"
                  >
                    <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/70 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-wider text-white backdrop-blur-sm">
                      <Images size={13} aria-hidden="true" />
                      Lihat gambar
                    </span>
                  </button>
                ) : item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Buka ${item.title} di tab baru`}
                    className="absolute inset-0 z-[3] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-accent"
                  >
                    <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/70 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-wider text-white backdrop-blur-sm">
                      Buka tautan
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </span>
                  </a>
                ) : null}
              </div>

              <div className="pf-project-card-content px-4 py-3.5 sm:px-5 sm:py-4">
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 font-mono text-[9px] uppercase tracking-[0.16em] sm:text-[10px]">
                  <span className="text-accent">{item.tag ?? item.meta}</span>
                  <span className="text-zinc-500">
                    {item.date ?? "Jan 2026"}
                  </span>
                </div>
                <ul className="mt-2.5 space-y-1.5">
                  {item.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex gap-2 text-[11px] leading-relaxed text-zinc-300 sm:text-xs"
                    >
                      <span
                        className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-[1px] bg-accent"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      ))}
      {activeGallery ? (
        <ProjectGalleryDialog
          item={activeGallery}
          onClose={() => setActiveGallery(null)}
        />
      ) : null}
    </div>
  );
}

function ProjectGalleryDialog({
  item,
  onClose,
}: {
  item: ShowcaseItem;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const images = item.galleryImages ?? [];
  const activeImage = images[activeIndex];
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, []);

  const showPrevious = () => {
    setActiveIndex((index) => (index - 1 + images.length) % images.length);
  };
  const showNext = () => {
    setActiveIndex((index) => (index + 1) % images.length);
  };

  if (!images.length) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="pf-gallery-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") showPrevious();
        if (event.key === "ArrowRight") showNext();
      }}
      className="pf-gallery-dialog m-auto w-[min(92vw,64rem)] max-w-none overflow-hidden rounded-2xl border border-white/15 bg-zinc-950 p-0 text-foreground shadow-2xl backdrop:bg-black/80"
    >
      <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 sm:px-5">
        <div className="min-w-0">
          <h2 id="pf-gallery-title" className="truncate text-sm font-semibold sm:text-base">
            {item.title}
          </h2>
          <p aria-live="polite" className="mt-0.5 font-mono text-[10px] text-zinc-400">
            Gambar {activeIndex + 1} dari {images.length}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            autoFocus
            aria-label="Tutup galeri"
            onClick={onClose}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X size={17} aria-hidden="true" />
          </button>
        </div>
      </div>

      {activeImage ? (
        <div
          className="relative flex h-[min(68vh,42rem)] min-h-56 items-center justify-center bg-black/40 p-3 sm:p-6"
          onTouchStart={(event) => {
            touchStartX.current = event.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(event) => {
            const startX = touchStartX.current;
            const endX = event.changedTouches[0]?.clientX;
            touchStartX.current = null;
            if (startX === null || endX === undefined) return;
            if (startX - endX > 40) showNext();
            if (endX - startX > 40) showPrevious();
          }}
        >
          <Image
            key={activeImage.src}
            src={activeImage.src}
            alt={activeImage.alt}
            fill
            loading="lazy"
            sizes="(min-width: 1040px) 60rem, 92vw"
            className="select-none object-contain p-3 sm:p-6"
          />
          {images.length > 1 ? (
            <>
              <button
                type="button"
                aria-label="Gambar sebelumnya"
                onClick={showPrevious}
                className="absolute left-2 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-sm transition-colors hover:bg-black"
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Gambar berikutnya"
                onClick={showNext}
                className="absolute right-2 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-sm transition-colors hover:bg-black"
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </>
          ) : null}
        </div>
      ) : null}
    </dialog>
  );
}

function SelectableShowcase({
  items,
  id,
  mode,
}: {
  items: ShowcaseItem[];
  id: string;
  mode: LayoutMode;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [linkPreviewReadyIndex, setLinkPreviewReadyIndex] = useState<number | null>(null);
  const [activeGallery, setActiveGallery] = useState<ShowcaseItem | null>(null);
  const galleryTriggerRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();
  const activeItem = items[activeIndex];
  useEffect(() => {
    if (!activeGallery) galleryTriggerRef.current?.focus();
  }, [activeGallery]);
  const layoutTransition = useMemo(
    () =>
      reduceMotion
        ? { duration: 0 }
        : { type: "spring" as const, stiffness: 240, damping: 30 },
    [reduceMotion],
  );
  const cardsPerPage = 5;
  const cardPageStart = Math.floor(activeIndex / cardsPerPage) * cardsPerPage;
  const visibleItems = items.slice(cardPageStart, cardPageStart + cardsPerPage);
  const cardPageEnd = cardPageStart + visibleItems.length;
  const inactiveDesktopCardWidth =
    visibleItems.length > 4
      ? "lg:w-[11%]"
      : visibleItems.length > 2
        ? "lg:w-[15%]"
        : "lg:w-[22%]";

  return (
    <div className="pf-selection-frame">
      {mode === "list" && id === "showcase-digital" ? (
        <DigitalProjectGallery items={items} />
      ) : mode === "cards" ? (
        <div className="flex h-full min-h-0 flex-col gap-3">
          <div className="flex shrink-0 items-center justify-between px-1">
            <p aria-live="polite" className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">
              Proyek {cardPageStart + 1}–{cardPageEnd} dari {items.length}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Tampilkan kelompok proyek sebelumnya"
                disabled={cardPageStart === 0}
                onClick={() => {
                  setLinkPreviewReadyIndex(null);
                  setActiveIndex(Math.max(0, cardPageStart - cardsPerPage));
                }}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-zinc-300 transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronLeft size={17} aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Tampilkan kelompok proyek berikutnya"
                disabled={cardPageEnd >= items.length}
                onClick={() => {
                  setLinkPreviewReadyIndex(null);
                  setActiveIndex(Math.min(cardPageStart + cardsPerPage, items.length - 1));
                }}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-zinc-300 transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronRight size={17} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            role="list"
            aria-label="Proyek pilihan"
            className="pf-accordion pf-mobile-card-stack flex min-h-0 min-w-0 flex-1 snap-x snap-mandatory gap-2 overflow-x-auto lg:overflow-hidden"
          >
            {visibleItems.map((item, visibleIndex) => {
              const index = cardPageStart + visibleIndex;
              const isActive = index === activeIndex;

              return (
                <motion.article
                  key={`${item.title}-${index}`}
                  layout
                  transition={layoutTransition}
                  role="listitem"
                  data-stack-active={isActive}
                  className={`group relative h-full min-w-0 shrink-0 snap-center overflow-hidden rounded-2xl border bg-zinc-900/80 transition-colors duration-300 ${
                    isActive
                      ? "w-[60%] border-white/25 shadow-[0_24px_64px_-40px_rgba(0,0,0,0.9)] lg:w-auto lg:flex-1"
                      : `w-12 border-white/15 ${inactiveDesktopCardWidth} lg:flex-none`
                  }`}
                >
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes={
                      isActive
                        ? "(min-width: 1024px) 55vw, 60vw"
                        : "(min-width: 1024px) 15vw, 48px"
                    }
                    className={`object-cover transition-[filter,transform] duration-700 ${
                      isActive
                        ? "scale-100 opacity-80"
                        : "scale-110 opacity-55 grayscale group-hover:scale-100 group-hover:opacity-70 group-hover:grayscale-0"
                    }`}
                  />
                  <div
                    aria-hidden
                    className={`absolute inset-0 transition-colors duration-500 ${
                      isActive
                        ? "bg-gradient-to-t from-black/95 via-black/15 to-black/5"
                        : "bg-black/25"
                    }`}
                  />

                  <button
                    type="button"
                    aria-controls={`${id}-detail`}
                    aria-expanded={isActive}
                    aria-pressed={isActive}
                    aria-haspopup={
                      item.href && isActive && linkPreviewReadyIndex === index
                        ? "dialog"
                        : undefined
                    }
                    aria-label={
                      item.href && isActive && linkPreviewReadyIndex === index
                        ? `Lihat gambar ${item.title}`
                        : `Tampilkan detail ${item.title}`
                    }
                    onClick={(event) => {
                      if (typeof item.href !== "string") {
                        setActiveIndex(index);
                        return;
                      }

                      if (!isActive || linkPreviewReadyIndex !== index) {
                        setActiveIndex(index);
                        setLinkPreviewReadyIndex(index);
                        return;
                      }

                      galleryTriggerRef.current = event.currentTarget;
                      setActiveGallery({
                        title: item.title,
                        meta: item.meta,
                        image: item.image,
                        alt: item.alt,
                        description: item.description,
                        bullets: item.bullets,
                        type: "gallery",
                        galleryImages: [{ src: item.image, alt: item.alt }],
                      });
                    }}
                    className="absolute inset-0 z-10 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-accent"
                  />
                  {isActive && item.type === "gallery" ? (
                    <button
                      type="button"
                      aria-haspopup="dialog"
                      aria-label={`Lihat gambar ${item.title}`}
                      onClick={(event) => {
                        galleryTriggerRef.current = event.currentTarget;
                        setActiveGallery(item);
                      }}
                      className="absolute right-4 top-4 z-30 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/70 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-wider text-white backdrop-blur-sm transition-colors hover:border-accent/60 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
                    >
                      <Images size={13} aria-hidden="true" />
                      Lihat gambar
                    </button>
                  ) : null}

                  {isActive ? (
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={`${activeIndex}-${item.title}`}
                        id={`${id}-detail`}
                        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduceMotion ? undefined : { opacity: 0, y: 8 }}
                        transition={{ duration: reduceMotion ? 0 : 0.28, ease: "easeOut" }}
                        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 max-h-[85%] overflow-y-auto p-4 sm:p-6"
                      >
                        <h3 className="mt-1 text-base font-semibold leading-tight text-white sm:text-xl">
                          {item.title}
                        </h3>
                        <p className="mt-2 max-w-2xl text-[11px] leading-relaxed text-zinc-200 sm:text-sm">
                          {item.description}
                        </p>
                        {item.href ? (
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noreferrer"
                            className="pointer-events-auto relative mt-3 inline-flex items-center gap-1 text-xs font-medium text-accent transition-colors hover:text-white"
                          >
                            Lihat proyek <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : null}
                      </motion.div>
                    </AnimatePresence>
                  ) : (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
                    >
                      <span className="pf-stack-collapsed-label max-h-[78%] overflow-hidden font-mono text-[10px] uppercase leading-tight tracking-[0.16em] text-white [writing-mode:vertical-rl]">
                        {item.title}
                      </span>
                    </span>
                  )}
                  {isActive ? (
                    <span className="pointer-events-none absolute left-4 top-4 z-20 max-w-[calc(100%-2rem)] truncate rounded-full border border-white/15 bg-black/70 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-100 backdrop-blur-sm sm:text-[10px]">
                      {item.meta}
                    </span>
                  ) : null}
                </motion.article>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="grid h-full min-h-0 min-w-0 grid-cols-1 md:grid-cols-[minmax(230px,0.82fr)_minmax(0,1.8fr)]">
          <nav
            aria-label="Daftar proyek"
            className="flex min-h-0 min-w-0 gap-2 overflow-x-auto border-b border-white/10 pb-3 md:flex-col md:overflow-y-auto md:border-b-0 md:border-r md:pb-0 md:pr-3"
          >
            {items.map((item, index) => {
              const isActive = index === activeIndex;

              return (
                <button
                  key={`${item.title}-${index}`}
                  type="button"
                  aria-controls={`${id}-detail`}
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => setActiveIndex(index)}
                  className={`min-w-52 rounded-xl border p-3 text-left transition-colors md:min-w-0 ${
                    isActive
                      ? "border-accent/50 bg-accent/10"
                      : "border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.05]"
                  }`}
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="mt-1 block text-sm font-medium leading-snug text-foreground">
                    {item.title}
                  </span>
                  <span className="mt-1 block text-[10px] leading-relaxed text-zinc-400">
                    {item.meta}
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="relative min-h-0 pt-3 md:pl-4 md:pt-0">
            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={`${activeIndex}-${activeItem.title}`}
                id={`${id}-detail`}
                aria-live="polite"
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: reduceMotion ? 0 : 0.2, ease: "easeOut" }}
                className="flex h-full min-h-0 flex-col overflow-y-auto"
              >
                <div className="relative h-36 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-zinc-950 sm:h-44 md:h-[46%]">
                  <Image
                    src={activeItem.image}
                    alt={activeItem.alt}
                    fill
                    sizes="(min-width: 768px) 60vw, 100vw"
                    className="object-cover"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"
                  />
                </div>
                <div className="min-h-0 flex-1 py-3 md:overflow-y-auto md:py-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                    {activeItem.meta}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold leading-tight text-foreground sm:text-xl">
                    {activeItem.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                    {activeItem.description}
                  </p>
                  <ul className="mt-2 space-y-1">
                    {activeItem.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex gap-2 text-xs leading-relaxed text-zinc-400"
                      >
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  {activeItem.href ? (
                    <a
                      href={activeItem.href}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-accent transition-colors hover:text-foreground"
                    >
                      Lihat proyek{" "}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      )}
      {mode === "cards" && activeGallery ? (
        <ProjectGalleryDialog
          item={activeGallery}
          onClose={() => setActiveGallery(null)}
        />
      ) : null}
    </div>
  );
}

export default function PortfolioShowcase() {
  const [activeTab, setActiveTab] = useState<TabKey>("drawings");
  const [layoutMode, setLayoutMode] = useState<LayoutMode>("cards");
  const showcaseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const shell = showcaseRef.current;
    if (!shell) return;

    const motionQuery = window.matchMedia(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
    );
    let cancelled = false;
    let loaded = false;
    let media:
      | {
          add: (conditions: string, callback: () => void) => void;
          revert: () => void;
        }
      | undefined;

    const setup = async () => {
      if (!motionQuery.matches || loaded || cancelled) return;
      loaded = true;

      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);
      media = gsap.matchMedia();
      media.add(motionQuery.media, () => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            id: "pf-showcase-shell",
            trigger: shell,
            start: "top 65%",
            end: "top 5%",
            scrub: 0.65,
          },
        });

        timeline.fromTo(
          shell,
          {
            rotationX: 18,
            scale: 1.04,
            transformOrigin: "50% 50%",
          },
          {
            rotationX: 0,
            scale: 1,
            transformOrigin: "50% 50%",
            ease: "none",
            duration: 1,
          },
        );

        return () => timeline.kill();
      });
    };

    motionQuery.addEventListener("change", setup);
    void setup();

    return () => {
      cancelled = true;
      motionQuery.removeEventListener("change", setup);
      media?.revert();
    };
  }, []);

  return (
    <Section
      id="portofolio"
      className="mt-8 px-4 pt-8 sm:px-6 lg:mt-12 lg:pt-10"
      containerClassName="max-w-[76rem] pf-section-container"
      padding="tight"
      withBorder={false}
    >
      <SectionHeading
        index="02"
        eyebrow="Portofolio Showcase"
        title="Portofolio Showcase"
        description="Thumbnail website dan spreadsheet dapat membuka tautan; kumpulan desain dibuka sebagai galeri yang bisa digeser. Beberapa visual masih berupa placeholder."
        align="center"
        size="large"
      />

      <div className="pf-showcase-perspective -mt-3">
        <div
          ref={showcaseRef}
          className="pf-showcase-shell mx-auto max-w-[82rem]"
        >
          <div className="pf-controls-row mx-auto mt-3 grid grid-cols-1 items-center gap-2 sm:grid-cols-[1fr_auto_1fr]">
            <div
              role="tablist"
              aria-label="Kategori portofolio"
              className="pf-category-tabs group mx-auto flex w-fit rounded-full border border-white/10 p-1.5 sm:col-start-2"
            >
              {TABS.map((tab) => {
                const isActive = activeTab === tab.key;

                return (
                  <button
                    key={tab.key}
                    role="tab"
                    type="button"
                    id={`tab-${tab.key}`}
                    aria-controls={`panel-${tab.key}`}
                    aria-selected={isActive}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActiveTab(tab.key)}
                    onKeyDown={(event) => {
                      const currentIndex = TABS.findIndex(({ key }) => key === tab.key);
                      const nextIndex =
                        event.key === "ArrowRight"
                          ? (currentIndex + 1) % TABS.length
                          : event.key === "ArrowLeft"
                            ? (currentIndex - 1 + TABS.length) % TABS.length
                            : event.key === "Home"
                              ? 0
                              : event.key === "End"
                                ? TABS.length - 1
                                : -1;

                      if (nextIndex < 0) return;
                      event.preventDefault();
                      const nextTab = TABS[nextIndex];
                      setActiveTab(nextTab.key);
                      event.currentTarget.parentElement
                        ?.querySelector<HTMLButtonElement>(`#tab-${nextTab.key}`)
                        ?.focus();
                    }}
                    className={`relative inline-flex h-10 cursor-pointer items-center justify-center rounded-full px-3 transition-colors sm:px-4 ${
                      isActive ? "bg-accent" : ""
                    }`}
                  >
                    <span
                      className={`relative whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.12em] transition-colors sm:text-xs ${
                        isActive ? "text-background" : "text-zinc-400 group-hover:text-zinc-200"
                      }`}
                    >
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {activeTab !== "drawings" ? (
              <div
                role="group"
                aria-label="Mode tampilan proyek"
                className="pf-mode-switch flex w-fit items-center gap-1 justify-self-end rounded-full border border-white/10 bg-black/20 p-1 sm:col-start-3"
              >
                <button
                  type="button"
                  aria-label="Tampilan daftar"
                  title="Daftar"
                  aria-pressed={layoutMode === "list"}
                  onClick={() => setLayoutMode("list")}
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                    layoutMode === "list"
                      ? "bg-white/[0.13] text-white"
                      : "text-zinc-500 hover:text-zinc-200"
                  }`}
                >
                  <List aria-hidden="true" size={16} strokeWidth={1.8} />
                </button>
                <button
                  type="button"
                  aria-label="Tampilan kartu"
                  title="Kartu"
                  aria-pressed={layoutMode === "cards"}
                  onClick={() => setLayoutMode("cards")}
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                    layoutMode === "cards"
                      ? "bg-white/[0.13] text-white"
                      : "text-zinc-500 hover:text-zinc-200"
                  }`}
                >
                  <LayoutGrid aria-hidden="true" size={15} strokeWidth={1.8} />
                </button>
              </div>
            ) : null}
          </div>

          <div className="pf-panels mx-auto mt-8 max-w-[82rem]">
            <div
              id={`panel-${activeTab}`}
              role="tabpanel"
              aria-labelledby={`tab-${activeTab}`}
              className="pf-panel pf-panel-active"
            >
              <MotionConfig reducedMotion="user">
                {activeTab === "drawings" ? (
                  <DrawingsCoverflow items={DRAWINGS} embedded />
                ) : (
                  <SelectableShowcase
                    key={activeTab}
                    id={`showcase-${activeTab}`}
                    items={SHOWCASE_ITEMS[activeTab]}
                    mode={layoutMode}
                  />
                )}
              </MotionConfig>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
