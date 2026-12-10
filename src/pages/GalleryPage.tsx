import { AnimatePresence, motion } from 'framer-motion';
import { Maximize2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { GALLERY_ITEMS } from '../data/collegeData';
import type { GalleryItem } from '../types/college';

const CATEGORIES: Array<'All' | GalleryItem['category']> = [
  'All',
  'Campus',
  'Laboratories',
  'Library',
  'Academic',
  'Events',
];

export function GalleryPage() {
  const [category, setCategory] = useState<'All' | GalleryItem['category']>('All');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const filtered =
    category === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
      <SectionHeading
        eyebrow="Rasipuram Campus Tour"
        title="Campus Gallery"
        subtitle="Explore our academic blocks, central library, DBT Star Life Sciences laboratories, AI computing studios, and convocation auditorium."
      />

      {/* Category Filter */}
      <div className="mt-10 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
              category === cat
                ? 'bg-[#D4AF37] text-[#09090B]'
                : 'border border-[#D4AF37]/25 bg-[#111114] text-zinc-300 hover:border-[#D4AF37]/60'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <motion.button
            key={item.id}
            type="button"
            layout
            onClick={() => setActiveItem(item)}
            className="group obsidian-card gold-border-glow overflow-hidden rounded-2xl text-left transition"
          >
            <div className="relative aspect-video overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-transparent" />
              <span className="absolute top-3 left-3 rounded-full border border-[#D4AF37]/40 bg-[#09090B]/80 px-3 py-1 text-[11px] font-semibold text-[#F3E5AB]">
                {item.category}
              </span>
              <span className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#09090B]/80 text-[#F3E5AB] opacity-0 transition group-hover:opacity-100">
                <Maximize2 className="h-4 w-4" />
              </span>
            </div>
            <div className="p-5">
              <h3 className="font-display text-2xl font-semibold text-white group-hover:text-[#F3E5AB]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-zinc-400">{item.caption}</p>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-[#D4AF37]/40 bg-[#111114]"
            >
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={() => setActiveItem(null)}
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white hover:bg-[#D4AF37] hover:text-black"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="max-h-[70vh] w-full object-cover"
              />
              <div className="p-6">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37]">
                  {activeItem.category}
                </span>
                <h3 className="mt-1 font-display text-3xl font-semibold text-white">
                  {activeItem.title}
                </h3>
                <p className="mt-2 text-sm text-zinc-300">{activeItem.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
