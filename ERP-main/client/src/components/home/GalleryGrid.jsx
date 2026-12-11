import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';

export default function GalleryGrid({ items }) {
  const [selectedIndex, setSelectedIndex] = useState(null);

  useEffect(() => {
    if (selectedIndex === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') setSelectedIndex((prev) => (prev + 1) % items.length);
      if (e.key === 'ArrowLeft') setSelectedIndex((prev) => (prev - 1 + items.length) % items.length);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, items.length]);

  const activeItem = selectedIndex !== null ? items[selectedIndex] : null;

  return (
    <>
      {/* Rule A8: Flush 4x3 bento grid with zero gaps */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:auto-rows-[205px]">
        {items.map((tile, idx) => (
          <button
            key={tile.id}
            type="button"
            onClick={() => setSelectedIndex(idx)}
            aria-label={`Inspect ${tile.title}`}
            className={`group relative overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--tint)] text-left cursor-pointer focus-visible:outline-none ${tile.spanClass} ${tile.aspectClass}`}
          >
            <img
              src={tile.image}
              alt={tile.alt}
              width={tile.width}
              height={tile.height}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/35 to-transparent"
            />

            <span className="absolute top-3 right-3 h-8 w-8 rounded-full bg-white/95 text-[var(--navy)] inline-flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity shadow-xs">
              <Expand className="h-4 w-4" aria-hidden="true" />
            </span>

            <div className="absolute bottom-3 left-4 right-4">
              <p className="font-heading text-sm sm:text-base font-bold text-white leading-tight drop-shadow-xs">
                {tile.title}
              </p>
              <p className="mt-0.5 text-xs text-white/95 line-clamp-1">{tile.caption}</p>
            </div>
          </button>
        ))}
      </div>

      {activeItem ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-[#071022]/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-3xl bg-[var(--surface)] border border-[var(--line)] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close gallery preview"
              className="absolute top-3 right-3 z-10 h-10 w-10 rounded-full bg-white/95 hover:bg-white text-[var(--navy)] inline-flex items-center justify-center shadow-md cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="aspect-[16/10] bg-[var(--tint)]">
              <img
                src={activeItem.image}
                alt={activeItem.alt}
                width={activeItem.width}
                height={activeItem.height}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-5 flex items-center justify-between gap-4 bg-[var(--surface)]">
              <div>
                <h3 className="font-heading text-lg font-bold text-[var(--navy)]">{activeItem.title}</h3>
                <p className="text-sm text-[var(--muted)]">{activeItem.caption}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  aria-label="Previous gallery photo"
                  onClick={() => setSelectedIndex((prev) => (prev - 1 + items.length) % items.length)}
                  className="h-9 w-9 rounded-full border border-[var(--line)] hover:bg-[var(--tint)] text-[var(--navy)] inline-flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next gallery photo"
                  onClick={() => setSelectedIndex((prev) => (prev + 1) % items.length)}
                  className="h-9 w-9 rounded-full border border-[var(--line)] hover:bg-[var(--tint)] text-[var(--navy)] inline-flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
