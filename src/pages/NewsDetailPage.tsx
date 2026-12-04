import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Eye, Clock, Share2, Check } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { Reveal, MotionCard } from '../components/MotionPrimitives';
import { cardHoverSpring } from '../utils/motion';
import { useNewsItem, useNewsList } from '../api/hooks';

export default function NewsDetailPage() {
  const { id } = useParams();
  const [copied, setCopied] = useState(false);

  const { item: article } = useNewsItem(id);
  const allNews = useNewsList();

  if (!article) {
    return (
      <>
        <PageHeader
          eyebrow="Yangiliklar"
          title="Maqola"
          accent="topilmadi"
          description="So'ralgan yangilik o'chirilgan yoki manzili o'zgargan bo'lishi mumkin."
          crumb="Topilmadi"
        />
        <section className="section-cream">
          <div className="container empty-state">
            <p>Ushbu yangilik mavjud emas.</p>
            <Link to="/news" className="btn btn-gold">
              <ArrowLeft size={16} /> Barcha yangiliklarga qaytish
            </Link>
          </div>
        </section>
      </>
    );
  }

  const Icon = article.icon;
  const related = allNews.filter(n => n.id !== article.id).slice(0, 3);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard restrictions
    }
  };

  return (
    <>
      <PageHeader
        eyebrow={article.cat}
        title={article.title}
        description={article.desc}
        crumb="Yangilik tafsiloti"
      />

      <section className="section-cream">
        <div className="container">
          <div className="article-layout">
            <MotionCard className="article-card" hoverY={-2}>
              <div className="article-card__bar">
                <div className="article-card__meta">
                  <span className="article-card__badge"><Icon size={15} /> {article.cat}</span>
                  <span><Calendar size={14} /> {article.date}</span>
                  <span><Clock size={14} /> {article.readTime}</span>
                  <span><Eye size={14} /> {article.views} ko'rish</span>
                </div>

                <motion.button
                  type="button"
                  className="article-share"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  transition={cardHoverSpring}
                  onClick={handleShare}
                >
                  {copied ? <><Check size={14} /> Nusxa olindi</> : <><Share2 size={14} /> Ulashish</>}
                </motion.button>
              </div>

              <div className="article-card__content">
                {article.imageUrl && (
                  <img
                    src={article.imageUrl}
                    alt={article.title}
                    style={{ width: '100%', maxHeight: 400, objectFit: 'cover', borderRadius: 8, marginBottom: 12 }}
                  />
                )}
                {article.content.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="article-card__footer">
                <Link to="/news" className="btn btn-ghost">
                  <ArrowLeft size={15} /> Barcha yangiliklar
                </Link>
                <Link to="/admissions" className="btn btn-gold">
                  Qabul 2026–2027
                </Link>
              </div>
            </MotionCard>

            <Reveal className="article-sidebar" delay={0.08}>
              <h3 className="article-sidebar__title">Boshqa yangiliklar</h3>
              <div className="article-sidebar__list">
                {related.map(r => {
                  const RelIcon = r.icon;
                  return (
                    <motion.div key={r.id} whileHover={{ x: 4 }} transition={cardHoverSpring}>
                      <Link to={`/news/${r.id}`} className="article-sidebar__item">
                        <span className="article-sidebar__icon"><RelIcon size={18} /></span>
                        <div>
                          <span className="news__item-cat">{r.cat}</span>
                          <strong>{r.title}</strong>
                          <small>{r.date}</small>
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
