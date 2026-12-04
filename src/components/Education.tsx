import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { subjects } from '../data/education';
import { Reveal, StaggerGrid, StaggerItem } from './MotionPrimitives';
import { cardHoverSpring } from '../utils/motion';

interface EducationProps {
  showMoreLink?: boolean;
}

export default function Education({ showMoreLink = true }: EducationProps) {
  return (
    <section id="education" className="edu">
      <div className="container">
        <Reveal className="edu__header">
          <h2 className="edu__title">
            O'quv<br />
            <em>dasturlari</em>
          </h2>
          <div>
            <p className="edu__desc">
              Davlat standartidan tashqari qo'shimcha chuqur kurslar, to'garaklar
              va amaliy laboratoriya mashg'ulotlari bilan boyitirilgan ta'lim.
            </p>
            {showMoreLink && (
              <motion.div style={{ display: 'inline-block', marginTop: 24 }} whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} transition={cardHoverSpring}>
                <Link to="/education" className="btn btn-gold">
                  To'garaklar va dars jadvali <ArrowRight size={15} />
                </Link>
              </motion.div>
            )}
          </div>
        </Reveal>

        <StaggerGrid className="edu__list" stagger={0.04}>
          {subjects.map(s => {
            const Icon = s.icon;
            return (
              <StaggerItem key={s.num} hoverable={false}>
                <motion.div whileHover={{ x: 6 }} transition={cardHoverSpring}>
                  <Link to={`/education/${s.slug}`} className="edu__item">
                    <span className="edu__item-num">{s.num}</span>
                    <div className="edu__item-left">
                      <span className="edu__item-icon">
                        <Icon size={22} strokeWidth={1.8} />
                      </span>
                      <div>
                        <div className="edu__item-title">{s.title}</div>
                        <div className="edu__item-desc">{s.desc}</div>
                      </div>
                    </div>
                    <span className="edu__item-tag">{s.tag}</span>
                    <ArrowRight size={18} className="edu__item-arrow" />
                  </Link>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
