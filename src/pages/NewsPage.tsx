import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Calendar, Eye, ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { Reveal } from '../components/MotionPrimitives';
import { cardHoverSpring, EASE_OUT } from '../utils/motion';
import { newsCategories } from '../data/news';
import { useNewsList } from '../api/hooks';

export default function NewsPage() {
  const news = useNewsList();
  const [cat, setCat] = useState("Barchasi");
  const [query, setQuery] = useState("");

  const filtered = news.filter(item => {
    const matchCat = cat === "Barchasi" || item.cat === cat;
    const q = query.trim().toLowerCase();
    const matchQ =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q) ||
      item.cat.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  return (
    <>
      <PageHeader
        eyebrow="Maktab hayoti"
        title="Yangiliklar va"
        accent="e'lonlar"
        description="Olimpiada natijalari, ilmiy ko'rgazmalar, sport musobaqalari va maktabimizdagi eng muhim voqealar."
        crumb="Yangiliklar"
      />

      <section className="section-cream">
        <div className="container">
          <Reveal className="filter-toolbar">
            <div className="filter-pills">
              {newsCategories.map(c => (
                <motion.button
                  key={c}
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  transition={cardHoverSpring}
                  className={`gallery__filter ${cat === c ? 'gallery__filter--active' : ''}`}
                  onClick={() => setCat(c)}
                >
                  {c}
                </motion.button>
              ))}
            </div>

            <div className="search-box">
              <Search size={16} />
              <input
                type="search"
                placeholder="Yangilik qidirish..."
                value={query}
                onChange={e => setQuery(e.target.value)}
                aria-label="Yangilik qidirish"
              />
            </div>
          </Reveal>

          {filtered.length === 0 ? (
            <Reveal className="empty-state">
              <p>Mos yangiliklar topilmadi.</p>
              <button type="button" className="btn btn-ghost" onClick={() => { setCat("Barchasi"); setQuery(""); }}>
                Barchasini ko'rsatish
              </button>
            </Reveal>
          ) : (
            <motion.div layout className="news-grid">
              <AnimatePresence mode="popLayout">
                {filtered.map(item => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 34, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.94 }}
                      transition={{ duration: 0.45, ease: EASE_OUT }}
                      whileHover={{ y: -9, scale: 1.02, transition: cardHoverSpring }}
                      whileTap={{ scale: 0.98 }}
                      style={{ display: 'flex' }}
                    >
                      <Link to={`/news/${item.id}`} className="news-card" style={{ width: '100%' }}>
                        <div className="news-card__top">
                          <span className="news-card__icon"><Icon size={20} /></span>
                          <span className="news__item-cat" style={{ marginBottom: 0 }}>{item.cat}</span>
                        </div>
                        <h3 className="news-card__title">{item.title}</h3>
                        <p className="news-card__desc">{item.desc}</p>
                        <div className="news-card__foot">
                          <span><Calendar size={13} /> {item.date}</span>
                          <span><Eye size={13} /> {item.views}</span>
                          <span className="news-card__read">O'qish <ArrowRight size={14} /></span>
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>
    </>
  );
}
