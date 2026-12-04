import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Briefcase,
  BookOpen,
  Quote,
  FileBadge,
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import TeacherPhoto from '../components/TeacherPhoto';
import { Reveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { cardHoverSpring, EASE_OUT } from '../utils/motion';
import { useTeacherItem, useTeachersList } from '../api/hooks';
import { subjects } from '../data/education';

export default function TeacherDetailPage() {
  const { id } = useParams();
  const [certIdx, setCertIdx] = useState<number | null>(null);

  const teacher = useTeacherItem(id);
  const allTeachers = useTeachersList();
  const certs = teacher?.certificates ?? [];
  const certCount = certs.length;

  const navCert = (dir: number) => {
    if (certCount === 0) return;
    setCertIdx(prev => (prev === null ? null : (prev + dir + certCount) % certCount));
  };

  useEffect(() => {
    if (certIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCertIdx(null);
      else if (e.key === 'ArrowLeft' && certCount > 0) {
        setCertIdx(prev => (prev === null ? null : (prev - 1 + certCount) % certCount));
      } else if (e.key === 'ArrowRight' && certCount > 0) {
        setCertIdx(prev => (prev === null ? null : (prev + 1) % certCount));
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [certIdx, certCount]);

  if (!teacher) {
    return (
      <>
        <PageHeader
          eyebrow="Pedagoglar"
          title="O'qituvchi"
          accent="topilmadi"
          description="So'ralgan pedagog profili topilmadi."
          crumb="Topilmadi"
        />
        <section className="section-cream">
          <div className="container empty-state">
            <p>Ushbu pedagog profili mavjud emas.</p>
            <Link to="/teachers" className="btn btn-gold">
              <ArrowLeft size={16} /> Barcha pedagoglarga qaytish
            </Link>
          </div>
        </section>
      </>
    );
  }

  const taughtSubjects = subjects.filter(s => teacher.subjectSlugs.includes(s.slug));
  const otherTeachers = allTeachers.filter(t => t.id !== teacher.id).slice(0, 3);
  const activeCert = certIdx !== null ? certs[certIdx] : null;

  return (
    <>
      <PageHeader
        eyebrow={`${teacher.department} · ${teacher.category}`}
        title={teacher.name}
        description={teacher.role}
        crumb={teacher.name}
      />

      <section className="section-cream">
        <div className="container">
          {/* Photo-first Hero Profile Card */}
          <Reveal className="teacher-hero-card">
            <motion.div className="teacher-hero-card__media" whileHover={{ scale: 1.01 }} transition={cardHoverSpring}>
              <TeacherPhoto photo={teacher.photo} initials={teacher.initials} name={teacher.name} size="hero" />
            </motion.div>

            <div className="teacher-hero-card__body">
              <div className="teacher-hero-card__badges">
                <span className="t-card__exp" style={{ marginBottom: 0 }}>{teacher.exp} tajriba</span>
                <span className="teacher-hero-card__dept">{teacher.department}</span>
              </div>

              <h2 className="teacher-hero-card__name">{teacher.name}</h2>
              <div className="teacher-hero-card__role">{teacher.role} · {teacher.category}</div>

              <blockquote className="teacher-hero-card__quote">
                <Quote size={20} />
                <span>"{teacher.quote}"</span>
              </blockquote>

              <p className="teacher-hero-card__bio">{teacher.bio}</p>

              <StaggerGrid className="modal-meta-grid" style={{ margin: '24px 0' }}>
                <StaggerItem className="modal-meta-card" hoverY={-3}>
                  <Briefcase size={16} />
                  <div>
                    <span>Pedagogik staj</span>
                    <strong>{teacher.exp}</strong>
                  </div>
                </StaggerItem>
                <StaggerItem className="modal-meta-card" hoverY={-3}>
                  <Award size={16} />
                  <div>
                    <span>Malaka toifasi</span>
                    <strong>{teacher.category}</strong>
                  </div>
                </StaggerItem>
              </StaggerGrid>

              <div className="modal-section-label">Yutuqlar va unvonlar</div>
              <div className="modal-chips" style={{ marginBottom: 28 }}>
                {teacher.awards.map(a => (
                  <motion.span key={a} className="modal-chip" whileHover={{ y: -2 }} transition={cardHoverSpring}>
                    {a}
                  </motion.span>
                ))}
              </div>

              {taughtSubjects.length > 0 && (
                <>
                  <div className="modal-section-label">
                    <BookOpen size={14} /> Dars beradigan yo'nalishlari
                  </div>
                  <div className="teacher-subjects-links">
                    {taughtSubjects.map(sub => {
                      const SubIcon = sub.icon;
                      return (
                        <motion.div key={sub.slug} whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} transition={cardHoverSpring}>
                          <Link to={`/education/${sub.slug}`} className="teacher-subject-pill">
                            <SubIcon size={16} />
                            <span>{sub.title}</span>
                            <ArrowRight size={14} />
                          </Link>
                        </motion.div>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          </Reveal>

          {/* Certificates Section */}
          <Reveal className="cert-section">
            <div className="section-head" style={{ marginBottom: 28 }}>
              <div>
                <div className="eyebrow"><FileBadge size={14} /> Hujjatlar va malaka</div>
                <h3 className="section-title-dark" style={{ fontSize: 'clamp(24px, 3vw, 34px)' }}>
                  Sertifikatlar va diplomlar
                </h3>
              </div>
              <span className="cert-count">{teacher.certificates.length} ta sertifikat</span>
            </div>

            <StaggerGrid className="cert-grid">
              {teacher.certificates.map((cert, idx) => (
                <StaggerItem key={cert.title} hoverY={-6}>
                  <button
                    type="button"
                    className="cert-card"
                    style={{ width: '100%' }}
                    onClick={() => setCertIdx(idx)}
                  >
                    <div className="cert-card__frame">
                      {cert.image ? (
                        <img src={cert.image} alt={cert.title} className="cert-card__img" loading="lazy" />
                      ) : (
                        <div className="cert-card__placeholder">
                          <div className="cert-card__seal">
                            <Award size={32} strokeWidth={1.5} />
                          </div>
                          <span className="cert-card__year-badge">{cert.year}</span>
                          <span className="cert-card__hint">Sertifikat surati uchun joy</span>
                        </div>
                      )}
                      <span className="cert-card__zoom">
                        <ZoomIn size={15} /> Kattalashtirish
                      </span>
                    </div>
                    <div className="cert-card__body">
                      <span className="cert-card__issuer">{cert.issuer} · {cert.year}</span>
                      <strong className="cert-card__title">{cert.title}</strong>
                    </div>
                  </button>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </Reveal>

          {/* Other teachers */}
          <div style={{ marginTop: 64 }}>
            <Reveal className="section-head" style={{ marginBottom: 28 }}>
              <div>
                <div className="eyebrow">Jamoamiz</div>
                <h3 className="section-title-dark" style={{ fontSize: 'clamp(24px, 3vw, 34px)' }}>
                  Boshqa pedagoglar
                </h3>
              </div>
              <Link to="/teachers" className="btn btn-ghost">
                Barcha pedagoglar <ArrowRight size={15} />
              </Link>
            </Reveal>

            <StaggerGrid className="teachers-grid">
              {otherTeachers.map(t => (
                <StaggerItem key={t.id} hoverY={-6}>
                  <Link to={`/teachers/${t.id}`} className="t-card t-card--grid">
                    <div className="t-card__media">
                      <TeacherPhoto photo={t.photo} initials={t.initials} name={t.name} size="card" />
                      <div className="t-card__exp t-card__exp--float">{t.exp}</div>
                    </div>
                    <div className="t-card__name">{t.name}</div>
                    <div className="t-card__role">{t.role}</div>
                    <p className="t-card__quote">"{t.quote}"</p>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* Certificate Lightbox */}
      <AnimatePresence>
        {certIdx !== null && activeCert && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setCertIdx(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeCert.title}
          >
            <button className="lightbox__close" onClick={() => setCertIdx(null)} aria-label="Yopish">
              <X size={18} />
            </button>
            {certs.length > 1 && (
              <button className="lightbox__nav lightbox__prev" onClick={e => { e.stopPropagation(); navCert(-1); }} aria-label="Oldingi sertifikat">
                <ChevronLeft size={24} />
              </button>
            )}
            <motion.div
              key={certIdx}
              className="lightbox__content"
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.24, ease: EASE_OUT }}
              onClick={e => e.stopPropagation()}
            >
              <div className="cert-lightbox__frame">
                {activeCert.image ? (
                  <img src={activeCert.image} alt={activeCert.title} className="cert-lightbox__img" />
                ) : (
                  <div className="cert-lightbox__placeholder">
                    <div className="cert-card__seal cert-card__seal--lg">
                      <Award size={56} strokeWidth={1.4} />
                    </div>
                    <span className="cert-card__year-badge">{activeCert.year}</span>
                    <strong>{activeCert.title}</strong>
                    <p>{activeCert.issuer}</p>
                    <small>Katta formatdagi sertifikat nusxasi uchun joy</small>
                  </div>
                )}
              </div>
              <div className="lightbox__cat">{activeCert.issuer} · {activeCert.year}</div>
              <div className="lightbox__title">{activeCert.title}</div>
            </motion.div>
            {certs.length > 1 && (
              <button className="lightbox__nav lightbox__next" onClick={e => { e.stopPropagation(); navCert(1); }} aria-label="Keyingi sertifikat">
                <ChevronRight size={24} />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
