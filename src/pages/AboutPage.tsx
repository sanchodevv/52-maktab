import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, ArrowRight, CheckCircle2, X, Calendar, ShieldCheck } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import TeacherPhoto from '../components/TeacherPhoto';
import { Reveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { cardHoverSpring, EASE_OUT } from '../utils/motion';
import {
  schoolNumbers,
  schoolValues,
  schoolTimeline,
  type SchoolDocument,
} from '../data/school';
import { useSchoolData } from '../api/hooks';

export default function AboutPage() {
  const { leadership, facilities, documents: schoolDocuments } = useSchoolData();
  const [selectedDoc, setSelectedDoc] = useState<(SchoolDocument & { fileUrl?: string }) | null>(null);

  useEffect(() => {
    if (!selectedDoc) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedDoc(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedDoc]);

  return (
    <>
      <PageHeader
        eyebrow="Biz haqimizda"
        title="Maktabimiz tarixi va"
        accent="qadriyatlari"
        description="1993-yildan buyon Toshkent shahrida sifatli ta'lim, zamonaviy tarbiya va ilmiy yutuqlar markazi sifatida faoliyat yuritib kelayotgan umumta'lim muassasasi."
        crumb="Maktab haqida"
      />

      {/* Numbers + Values */}
      <section className="about" style={{ paddingTop: 72 }}>
        <div className="container">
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

          <div className="about__values">
            <Reveal className="about__values-header">
              <h2 className="about__values-title">
                Maqsad va<br />
                qadriyatlarimiz
              </h2>
              <p className="about__values-desc">
                Har bir o'quvchining individual qobiliyatini ro'yobga chiqarish, halollik va bilimga intilish muhitini yaratish — bosh tamoyilimiz.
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

      {/* Timeline */}
      <section className="section-dark">
        <div className="container">
          <Reveal>
            <div className="eyebrow">Rivojlanish yo'li</div>
            <h2 className="section-title-light">Asosiy bosqichlar</h2>
          </Reveal>
          <StaggerGrid className="timeline-grid">
            {schoolTimeline.map(item => (
              <StaggerItem key={item.year} className="timeline-card" hoverY={-6}>
                <div className="timeline-card__year">{item.year}</div>
                <h3 className="timeline-card__title">{item.title}</h3>
                <p className="timeline-card__desc">{item.desc}</p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Leadership */}
      <section className="section-cream">
        <div className="container">
          <Reveal className="section-head">
            <div>
              <div className="eyebrow">Ma'muriyat</div>
              <h2 className="section-title-dark">Maktab rahbariyati</h2>
            </div>
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} transition={cardHoverSpring}>
              <Link to="/contact" className="btn btn-ghost">
                Qabulga yozilish <ArrowRight size={15} />
              </Link>
            </motion.div>
          </Reveal>

          <StaggerGrid className="leader-grid">
            {leadership.map(l => (
              <StaggerItem key={l.slug} hoverY={-6}>
                <Link to={`/about/leadership/${l.slug}`} className="leader-card leader-card--link">
                  <div className="t-card__media">
                    <TeacherPhoto photo={l.photo} initials={l.initials} name={l.name} size="card" />
                    <div className="t-card__exp t-card__exp--float">{l.experience}</div>
                  </div>
                  <h3 className="leader-card__name">{l.name}</h3>
                  <div className="leader-card__pos">{l.position}</div>
                  <p className="leader-card__bio">{l.bio}</p>
                  <div className="leader-card__time">
                    <Clock size={14} /> Qabul: {l.reception}
                  </div>
                  <span className="facility-card__more" style={{ marginTop: 12, paddingTop: 0 }}>
                    Batafsil profil <ArrowRight size={14} />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Facilities & Documents */}
      <section className="section-cream-alt">
        <div className="container">
          <Reveal>
            <div className="eyebrow">Sharoitlar</div>
            <h2 className="section-title-dark" style={{ marginBottom: 40 }}>Maktab infratuzilmasi</h2>
          </Reveal>

          <StaggerGrid className="facility-grid" stagger={0.05}>
            {facilities.map(f => {
              const Icon = f.icon;
              return (
                <StaggerItem key={f.slug} hoverY={-6}>
                  <Link to={`/about/rooms/${f.slug}`} className="facility-card">
                    <div className="facility-card__icon">
                      <Icon size={22} strokeWidth={1.8} />
                    </div>
                    <div className="facility-card__count">{f.count}</div>
                    <h3 className="facility-card__title">{f.title}</h3>
                    <p className="facility-card__desc">{f.desc}</p>
                    <span className="facility-card__more">
                      Suratlar va batafsil <ArrowRight size={14} />
                    </span>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          <Reveal className="docs-panel">
            <div>
              <div className="eyebrow">Ochiqlik</div>
              <h3 className="docs-panel__title">Me'yoriy hujjatlar</h3>
              <p className="docs-panel__sub">
                Maktab faoliyatini tartibga soluvchi asosiy nizom va qoidalar bilan tanishing.
              </p>
            </div>
            <div className="docs-list">
              {schoolDocuments.map(doc => {
                const Icon = doc.icon;
                const active = selectedDoc?.code === doc.code;
                return (
                  <motion.button
                    key={doc.code}
                    type="button"
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.99 }}
                    transition={cardHoverSpring}
                    className={`doc-row ${active ? 'doc-row--active' : ''}`}
                    onClick={() => setSelectedDoc(doc)}
                  >
                    <div className="doc-row__icon"><Icon size={18} /></div>
                    <div className="doc-row__info">
                      <strong>{doc.title}</strong>
                      <span>{doc.meta} · {doc.code}</span>
                    </div>
                    <span className="doc-row__badge">Ko'rish</span>
                  </motion.button>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      <AnimatePresence>
        {selectedDoc && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedDoc(null)}
          >
            <motion.div
              className="modal-box"
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.25, ease: EASE_OUT }}
              onClick={e => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="doc-modal-title"
            >
              <button className="modal-close" onClick={() => setSelectedDoc(null)} aria-label="Yopish">
                <X size={18} />
              </button>
              <div className="modal-eyebrow">{selectedDoc.meta} · {selectedDoc.code}</div>
              <h3 id="doc-modal-title" className="modal-title">{selectedDoc.title}</h3>
              <p className="modal-body">{selectedDoc.summary}</p>

              <div className="modal-meta-grid">
                <div className="modal-meta-card">
                  <Calendar size={16} />
                  <div>
                    <span>Tasdiqlangan sana</span>
                    <strong>{selectedDoc.approvedDate}</strong>
                  </div>
                </div>
                <div className="modal-meta-card">
                  <ShieldCheck size={16} />
                  <div>
                    <span>Mas'ul organ</span>
                    <strong>{selectedDoc.approvedBy}</strong>
                  </div>
                </div>
              </div>

              <div className="modal-section-label">Asosiy bandlar</div>
              <ul className="checklist" style={{ marginBottom: 24 }}>
                {selectedDoc.clauses.map(clause => (
                  <li key={clause}>
                    <CheckCircle2 size={16} />
                    <span>{clause}</span>
                  </li>
                ))}
              </ul>

              <div className="modal-actions">
                {selectedDoc.fileUrl && (
                  <a href={selectedDoc.fileUrl} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
                    Hujjatni ochish / yuklab olish <ArrowRight size={15} />
                  </a>
                )}
                {selectedDoc.actionTo && selectedDoc.actionLabel && (
                  <Link to={selectedDoc.actionTo} className="btn btn-gold" onClick={() => setSelectedDoc(null)}>
                    {selectedDoc.actionLabel} <ArrowRight size={15} />
                  </Link>
                )}
                <button type="button" className="btn btn-ghost" onClick={() => setSelectedDoc(null)}>
                  Yopish
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
