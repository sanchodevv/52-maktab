import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { schoolNumbers, schoolValues } from '../data/school';
import { Reveal, StaggerGrid, StaggerItem } from './MotionPrimitives';
import { cardHoverSpring } from '../utils/motion';

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <Reveal className="about__top">
          <div className="about__quote-side">
            <div className="eyebrow">Biz haqimizda</div>
            <p className="about__pull-quote">
              Bilim — bu eng yaxshi meros,<br />
              <strong>maktab — uning kaliti.</strong>
            </p>
            <p className="about__quote-attr">— 52-sonli maktab pedagoglar jamoasi</p>
          </div>

          <div className="about__info-side">
            <div className="about__year">1993</div>
            <p className="about__since">yildan buyon faoliyatdamiz</p>
            <p className="about__body">
              Toshkent shahrida joylashgan 52-sonli umumta'lim maktabi — asosiy va o'rta ta'lim
              bosqichlarida zamonaviy bilim beradigan, sport va madaniy hayoti boy muassasa.
              Kompyuter laboratoriyamiz, kutubxonamiz va sport maydonlarimiz o'quvchilarga har
              tomonlama rivojlanish imkoniyatini yaratadi.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} transition={cardHoverSpring}>
                <Link to="/about" className="btn btn-dark">
                  Batafsil ma'lumot <ArrowRight size={15} />
                </Link>
              </motion.div>
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} transition={cardHoverSpring}>
                <Link to="/admissions" className="btn btn-ghost">
                  Qabul shartlari
                </Link>
              </motion.div>
            </div>
          </div>
        </Reveal>

        {/* Stats strip — inside container */}
        <StaggerGrid className="about__numbers">
          {schoolNumbers.map(n => (
            <StaggerItem key={n.label} className="about__number-item" hoverY={-4}>
              <div className="about__number-val">
                {n.val}<sup>{n.suf}</sup>
              </div>
              <div className="about__number-label">{n.label}</div>
            </StaggerItem>
          ))}
        </StaggerGrid>

        {/* Values */}
        <div className="about__values">
          <Reveal className="about__values-header">
            <h2 className="about__values-title">
              Nima uchun aynan<br />
              52-sonli maktab?
            </h2>
            <p className="about__values-desc">
              Biz shunchaki ta'lim beramiz emas — hayotga tayyorlaymiz.
              Har bir qadamda o'quvchining rivojini ustuvor qo'yamiz.
            </p>
          </Reveal>

          <StaggerGrid className="about__values-list">
            {schoolValues.map(v => {
              const Icon = v.icon;
              return (
                <StaggerItem key={v.title} className="about__value" hoverY={-6}>
                  <div className="about__value-icon">
                    <Icon size={20} strokeWidth={2} />
                  </div>
                  <h3 className="about__value-title">{v.title}</h3>
                  <p className="about__value-body">{v.body}</p>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}
