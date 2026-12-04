import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Eye } from 'lucide-react';
import { useNewsList } from '../api/hooks';
import { Reveal, MotionCard, StaggerGrid, StaggerItem } from './MotionPrimitives';
import { cardHoverSpring } from '../utils/motion';

export default function News() {
  const navigate = useNavigate();
  const news = useNewsList();
  const featured = news[0];
  const rest = news.slice(1, 4);
  const FeaturedIcon = featured.icon;

  return (
    <section id="news" className="news">
      <div className="container">
        <Reveal className="news__header">
          <h2 className="news__title">Yangiliklar</h2>
          <div className="news__count">
            <strong>{news.length}</strong>
            so'nggi xabar
          </div>
        </Reveal>

        <div className="news__layout">
          {/* Featured */}
          <MotionCard
            className="news__featured"
            role="button"
            tabIndex={0}
            hoverY={-4}
            onClick={() => navigate(`/news/${featured.id}`)}
            onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); navigate(`/news/${featured.id}`); } }}
          >
            <div className="news__feat-emoji" aria-hidden>
              <FeaturedIcon size={72} strokeWidth={1.4} />
            </div>
            <div className="news__feat-cat">{featured.cat}</div>
            <h3 className="news__feat-title">{featured.title}</h3>
            <p className="news__feat-desc">{featured.desc}</p>
            <div className="news__feat-meta">
              <span><Calendar size={14} /> {featured.date}</span>
              <span><Eye size={14} /> {featured.views} ko'rish</span>
            </div>
            <div className="news__feat-arrow">
              To'liq o'qish <ArrowRight size={16} />
            </div>
          </MotionCard>

          {/* List */}
          <StaggerGrid className="news__list">
            {rest.map(item => {
              const ItemIcon = item.icon;
              return (
                <StaggerItem
                  key={item.id}
                  className="news__item"
                  role="button"
                  tabIndex={0}
                  hoverY={-3}
                  onClick={() => navigate(`/news/${item.id}`)}
                  onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); navigate(`/news/${item.id}`); } }}
                >
                  <div className="news__item-emoji">
                    <ItemIcon size={22} strokeWidth={1.8} />
                  </div>
                  <div className="news__item-body">
                    <div className="news__item-cat">{item.cat}</div>
                    <div className="news__item-title">{item.title}</div>
                    <div className="news__item-date">{item.date} · {item.views} ko'rish</div>
                  </div>
                </StaggerItem>
              );
            })}

            <motion.div whileHover={{ x: 4 }} whileTap={{ scale: 0.99 }} transition={cardHoverSpring}>
              <Link to="/news" className="news__all-btn">
                <span>Barcha yangiliklar ({news.length})</span>
                <ArrowRight size={18} color="var(--gold)" />
              </Link>
            </motion.div>
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}
