import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowDown } from 'lucide-react';
import schoolImg from '../assets/school_hero.png';
import { SCHOOL_YEARS } from '../data/school';
import { EASE_OUT, cardHoverSpring } from '../utils/motion';

const ticker = [
  "1993-yildan buyon",
  "1500+ o'quvchi",
  "89 nafar o'qituvchi",
  "47 olimpiada sovrindori",
  "Zamonaviy IT laboratoriya",
  "Xalqaro hamkorlik dasturlari",
  "1993-yildan buyon",
  "1500+ o'quvchi",
  "89 nafar o'qituvchi",
  "47 olimpiada sovrindori",
  "Zamonaviy IT laboratoriya",
  "Xalqaro hamkorlik dasturlari",
];

const go = (href: string) =>
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

export default function Hero() {
  return (
    <section id="home" className="hero">
      <motion.div
        className="hero__deco-num"
        aria-hidden
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: EASE_OUT }}
      >
        52
      </motion.div>
      <div className="hero__deco-line" aria-hidden />

      {/* LEFT */}
      <div className="hero__left">
        <motion.div
          className="hero__eyebrow"
          initial={{ opacity: 0, x: -28 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
        >
          <span />
          Toshkent shahri · 1993-yildan buyon
        </motion.div>

        <motion.h1
          className="hero__title"
          initial={{ opacity: 0, y: 42 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: EASE_OUT }}
        >
          Kelajak<br />
          <em>ilm bilan</em><br />
          boshlanadi
        </motion.h1>

        <motion.p
          className="hero__desc"
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2, ease: EASE_OUT }}
        >
          52-sonli umumta'lim maktabi — har bir o'quvchining salohiyatini ko'ruvchi,
          zamonaviy usullar va fidoyi pedagoglar bilan kelajakka tayyorlaydigan muassasa.
        </motion.p>

        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: EASE_OUT }}
        >
          <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} transition={cardHoverSpring}>
            <Link to="/about" className="btn btn-gold">
              Maktab haqida <ArrowRight size={16} />
            </Link>
          </motion.div>
          <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} transition={cardHoverSpring}>
            <Link to="/admissions" className="btn btn-outline-cream">
              Qabul 2026–2027
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero__stats"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.32, ease: EASE_OUT }}
        >
          {[
            { num: "1500", suf: "+", label: "O'quvchilar" },
            { num: "89",   suf: "",  label: "O'qituvchilar" },
            { num: String(SCHOOL_YEARS), suf: "", label: "Yil tajriba" },
            { num: "98",   suf: "%", label: "Muvaffaqiyat" },
          ].map(s => (
            <motion.div key={s.label} whileHover={{ y: -3 }} transition={cardHoverSpring}>
              <div className="hero__stat-num">{s.num}<span style={{ color: 'var(--gold-lt)', fontSize: '0.65em' }}>{s.suf}</span></div>
              <div className="hero__stat-label">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* RIGHT */}
      <motion.div
        className="hero__right"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, ease: EASE_OUT }}
      >
        <img src={schoolImg} alt="52-sonli maktab binosi" className="hero__img" />

        {/* Achievement badge */}
        <motion.div
          className="hero__badge"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
          transition={{
            opacity: { duration: 0.6, delay: 0.35, ease: EASE_OUT },
            x: { duration: 0.6, delay: 0.35, ease: EASE_OUT },
            y: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 },
          }}
          whileHover={{ scale: 1.05 }}
        >
          <span className="hero__badge-num">47</span>
          <span className="hero__badge-text">olimpiada sovrindori — 2026</span>
        </motion.div>

        {/* Scroll hint */}
        <motion.button
          onClick={() => go('#about')}
          aria-label="Pastga aylantirish"
          whileHover={{ y: 4 }}
          style={{
            position: 'absolute', bottom: 60, right: 32,
            display: 'flex', alignItems: 'center', gap: 8,
            color: 'rgba(255,255,255,0.45)', fontSize: 11,
            fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase',
            background: 'none', border: 'none', cursor: 'pointer',
            writingMode: 'vertical-rl', zIndex: 3,
          }}
        >
          Pastga
          <ArrowDown size={14} />
        </motion.button>
      </motion.div>

      {/* Ticker */}
      <div className="hero__ticker">
        <div className="hero__ticker-track">
          {ticker.map((t, i) => (
            <span key={i} className="hero__ticker-item">{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
