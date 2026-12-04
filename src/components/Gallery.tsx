import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { galleryCats } from '../data/gallery';
import { useGalleryList } from '../api/hooks';
import { Reveal } from './MotionPrimitives';
import { cardHoverSpring, EASE_OUT } from '../utils/motion';

interface GalleryProps {
  compact?: boolean;
}

export default function Gallery({ compact = false }: GalleryProps) {
  const galleryItems = useGalleryList();
  const [active, setActive] = useState("Barchasi");
  const [light, setLight] = useState<number | null>(null);

  const source = compact ? galleryItems.slice(0, 6) : galleryItems;
  const filtered = active === "Barchasi" ? source : source.filter(i => i.cat === active);
  const activeItem = light !== null ? filtered.find(i => i.id === light) : null;

  const nav = (d: number) => {
    if (light === null || filtered.length === 0) return;
    const idx = filtered.findIndex(i => i.id === light);
    const safeIdx = idx === -1 ? 0 : idx;
    setLight(filtered[(safeIdx + d + filtered.length) % filtered.length].id);
  };

  useEffect(() => {
    if (light === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLight(null);
      else if (e.key === 'ArrowLeft' && filtered.length > 0) {
        const idx = filtered.findIndex(i => i.id === light);
        const safeIdx = idx === -1 ? 0 : idx;
        setLight(filtered[(safeIdx - 1 + filtered.length) % filtered.length].id);
      } else if (e.key === 'ArrowRight' && filtered.length > 0) {
        const idx = filtered.findIndex(i => i.id === light);
        const safeIdx = idx === -1 ? 0 : idx;
        setLight(filtered[(safeIdx + 1) % filtered.length].id);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [light, filtered]);

  const ActiveIcon = activeItem?.icon;

  return (
    <section id="gallery" className="gallery">
      <div className="container">
        <Reveal className="gallery__header">
          <div className="eyebrow">Galereya</div>
          <h2 className="gallery__title">
            Maktab <em>hayotidan</em>
          </h2>
          <p className="gallery__subtitle">O'quvchilar, tadbirlar va kundalik lahzalardan</p>
        </Reveal>

        <Reveal delay={0.06} className="gallery__filters">
          {galleryCats.map(c => (
            <motion.button
              key={c}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={cardHoverSpring}
              className={`gallery__filter ${active === c ? 'gallery__filter--active' : ''}`}
              onClick={() => { setActive(c); setLight(null); }}
            >
              {c}
            </motion.button>
          ))}
        </Reveal>

        <motion.div layout className="gallery__grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => {
              const layout = i === 0 ? 'gallery__cell--big' : i === 4 ? 'gallery__cell--wide' : '';
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.3, ease: EASE_OUT }}
                  whileHover={{ y: -4 }}
                  className={`gallery__cell ${layout}`}
                  role="button"
                  tabIndex={0}
                  aria-label={item.title}
                  onClick={() => setLight(item.id)}
                  onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setLight(item.id); } }}
                >
                  <div className="gallery__cell-bg" style={{ background: item.bg }}>
                    {item.imageUrl ? (
                      <img src={item.imageUrl} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                      <div className="gallery__icon-ring">
                        <Icon size={i === 0 ? 52 : 34} strokeWidth={1.6} />
                      </div>
                    )}
                  </div>
                  <div className="gallery__cell-overlay">
                    <div className="gallery__cell-cat">{item.cat}</div>
                    <div className="gallery__cell-title">{item.title}</div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {compact && (
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <motion.div style={{ display: 'inline-block' }} whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} transition={cardHoverSpring}>
              <Link to="/gallery" className="btn btn-ghost">
                To'liq galereyani ochish <ArrowRight size={15} />
              </Link>
            </motion.div>
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {light !== null && activeItem && ActiveIcon && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setLight(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <button className="lightbox__close" onClick={() => setLight(null)} aria-label="Yopish">
              <X size={18} />
            </button>
            <button className="lightbox__nav lightbox__prev" onClick={e => { e.stopPropagation(); nav(-1); }} aria-label="Oldingi">
              <ChevronLeft size={24} />
            </button>
            <motion.div
              key={activeItem.id}
              className="lightbox__content"
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.24, ease: EASE_OUT }}
              onClick={e => e.stopPropagation()}
            >
              <div className="lightbox__img" style={{ background: activeItem.bg }}>
                {activeItem.imageUrl ? (
                  <img src={activeItem.imageUrl} alt={activeItem.title} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 8 }} />
                ) : (
                  <div className="gallery__icon-ring gallery__icon-ring--lg">
                    <ActiveIcon size={72} strokeWidth={1.5} />
                  </div>
                )}
              </div>
              <div className="lightbox__cat">{activeItem.cat} · {activeItem.date}</div>
              <div className="lightbox__title">{activeItem.title}</div>
              <p style={{ color: 'rgba(246,243,236,0.6)', fontSize: 14, marginTop: 8, maxWidth: 440 }}>
                {activeItem.desc}
              </p>
            </motion.div>
            <button className="lightbox__nav lightbox__next" onClick={e => { e.stopPropagation(); nav(1); }} aria-label="Keyingi">
              <ChevronRight size={24} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
