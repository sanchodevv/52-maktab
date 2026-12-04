import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Clock, Calendar, ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Education from '../components/Education';
import { Reveal, MotionCard } from '../components/MotionPrimitives';
import { cardHoverSpring, EASE_OUT } from '../utils/motion';
import { educationStages, clubsSchedule, bellSchedule } from '../data/education';

export default function EducationPage() {
  const [stageId, setStageId] = useState(educationStages[0].id);
  const currentStage = educationStages.find(s => s.id === stageId) || educationStages[0];

  return (
    <>
      <PageHeader
        eyebrow="O'quv jarayoni"
        title="Ta'lim dasturlari va"
        accent="to'garaklar"
        description="Boshlang'ich sinfdan bitiruv bosqichigacha tizimli ta'lim, laboratoriya mashg'ulotlari, sport seksiyalari va qo'ng'iroqlar jadvali."
        crumb="Ta'lim"
      />

      {/* Stages */}
      <section className="section-cream">
        <div className="container">
          <Reveal className="section-head">
            <div>
              <div className="eyebrow">Bosqichlar</div>
              <h2 className="section-title-dark">Ta'lim tizimi</h2>
            </div>
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} transition={cardHoverSpring}>
              <Link to="/admissions" className="btn btn-gold">
                Qabulga ariza berish <ArrowRight size={15} />
              </Link>
            </motion.div>
          </Reveal>

          <Reveal className="stage-tabs">
            {educationStages.map(st => (
              <motion.button
                key={st.id}
                type="button"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                transition={cardHoverSpring}
                className={`stage-tab ${stageId === st.id ? 'stage-tab--active' : ''}`}
                onClick={() => setStageId(st.id)}
              >
                <span>{st.grades}</span>
                <strong>{st.label}</strong>
              </motion.button>
            ))}
          </Reveal>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentStage.id}
              className="stage-panel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: EASE_OUT }}
            >
              <div className="stage-panel__left">
                <div className="eyebrow">{currentStage.grades}</div>
                <h3 className="stage-panel__title">{currentStage.label}</h3>
                <p className="stage-panel__desc">{currentStage.summary}</p>
              </div>
              <div className="stage-panel__list">
                {currentStage.highlights.map(h => (
                  <motion.div key={h} className="stage-panel__item" whileHover={{ x: 4 }} transition={cardHoverSpring}>
                    <span className="stage-panel__check"><Check size={15} /></span>
                    <span>{h}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Subjects interactive list */}
      <Education showMoreLink={false} />

      {/* Clubs & Bell Schedule */}
      <section className="section-cream-alt">
        <div className="container">
          <div className="schedules-grid">
            <MotionCard className="schedule-card" hoverY={-3}>
              <div className="eyebrow"><Calendar size={13} /> Darsdan tashqari</div>
              <h3 className="schedule-card__title">To'garaklar va seksiyalar jadvali</h3>
              <div className="clubs-list">
                {clubsSchedule.map(c => (
                  <motion.div key={c.name} className="club-row" whileHover={{ x: 4 }} transition={cardHoverSpring}>
                    <div>
                      <strong>{c.name}</strong>
                      <span>{c.teacher} · {c.room}</span>
                    </div>
                    <div className="club-row__time">
                      <strong>{c.days}</strong>
                      <span>{c.time}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </MotionCard>

            <MotionCard className="schedule-card schedule-card--dark" delay={0.08} hoverY={-3}>
              <div className="eyebrow"><Clock size={13} /> Kun tartibi</div>
              <h3 className="schedule-card__title" style={{ color: 'var(--cream)' }}>
                Qo'ng'iroqlar jadvali
              </h3>
              <div className="bell-table">
                <div className="bell-row bell-row--head">
                  <span>Dars</span>
                  <span>1-smena</span>
                  <span>2-smena</span>
                </div>
                {bellSchedule.map(b => (
                  <motion.div key={b.lesson} className="bell-row" whileHover={{ x: 4 }} transition={cardHoverSpring}>
                    <strong>{b.lesson}</strong>
                    <span>{b.shift1}</span>
                    <span>{b.shift2}</span>
                  </motion.div>
                ))}
              </div>
            </MotionCard>
          </div>
        </div>
      </section>
    </>
  );
}
