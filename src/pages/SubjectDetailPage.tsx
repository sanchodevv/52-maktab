import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Clock,
  MapPin,
  CheckCircle2,
  Award,
  Target,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import TeacherPhoto from '../components/TeacherPhoto';
import { Reveal, StaggerGrid, StaggerItem, MotionCard } from '../components/MotionPrimitives';
import { cardHoverSpring } from '../utils/motion';
import { subjects } from '../data/education';
import { useTeachersList } from '../api/hooks';

export default function SubjectDetailPage() {
  const { slug } = useParams();
  const teachers = useTeachersList();
  const subject = subjects.find(s => s.slug === slug);

  if (!subject) {
    return (
      <>
        <PageHeader
          eyebrow="Ta'lim"
          title="Fan yo'nalishi"
          accent="topilmadi"
          description="So'ralgan o'quv dasturi topilmadi yoki boshqa manzilga ko'chirilgan."
          crumb="Topilmadi"
        />
        <section className="section-cream">
          <div className="container empty-state">
            <p>Ushbu fan yo'nalishi mavjud emas.</p>
            <Link to="/education" className="btn btn-gold">
              <ArrowLeft size={16} /> Ta'lim sahifasiga qaytish
            </Link>
          </div>
        </section>
      </>
    );
  }

  const Icon = subject.icon;
  const subjectTeachers = teachers.filter(t => t.subjectSlugs.includes(subject.slug));
  const otherSubjects = subjects.filter(s => s.slug !== subject.slug).slice(0, 4);

  return (
    <>
      <PageHeader
        eyebrow={`${subject.num} · ${subject.tag}`}
        title={subject.title}
        description={subject.desc}
        crumb={subject.title}
      />

      <section className="section-cream">
        <div className="container">
          <div className="subject-layout">
            {/* Main Details */}
            <div className="subject-main">
              <MotionCard className="subject-overview" hoverY={-3}>
                <div className="subject-overview__head">
                  <div className="subject-overview__icon">
                    <Icon size={28} strokeWidth={1.8} />
                  </div>
                  <div>
                    <div className="eyebrow" style={{ marginBottom: 6 }}>Dastur tavsifi</div>
                    <h2 className="subject-overview__title">{subject.title}</h2>
                  </div>
                </div>
                <p className="subject-overview__text">{subject.details}</p>

                <div className="subject-goal">
                  <Target size={20} />
                  <div>
                    <strong>Kutilayotgan natija</strong>
                    <p>{subject.goal}</p>
                  </div>
                </div>
              </MotionCard>

              {/* Syllabus topics */}
              <Reveal className="subject-block">
                <h3 className="subject-block__title">O'quv dasturi asosiy yo'nalishlari</h3>
                <StaggerGrid className="subject-topics">
                  {subject.topics.map(topic => (
                    <StaggerItem key={topic} className="subject-topic" hoverY={-3}>
                      <CheckCircle2 size={18} />
                      <span>{topic}</span>
                    </StaggerItem>
                  ))}
                </StaggerGrid>
              </Reveal>

              {/* Assigned Teachers with Photo Slots */}
              <Reveal className="subject-block">
                <div className="section-head" style={{ marginBottom: 24 }}>
                  <div>
                    <div className="eyebrow" style={{ marginBottom: 8 }}>Pedagoglar</div>
                    <h3 className="subject-block__title" style={{ marginBottom: 0 }}>
                      Fan o'qituvchilari
                    </h3>
                  </div>
                  <Link to="/teachers" className="btn btn-ghost">
                    Barcha pedagoglar <ArrowRight size={15} />
                  </Link>
                </div>

                <StaggerGrid className="subject-teachers">
                  {subjectTeachers.map(t => (
                    <StaggerItem key={t.id} hoverY={-4}>
                      <Link to={`/teachers/${t.id}`} className="subject-teacher-card subject-teacher-card--link">
                        <TeacherPhoto photo={t.photo} initials={t.initials} name={t.name} size="xl" />
                        <div className="subject-teacher-card__info">
                          <div className="subject-teacher-card__top">
                            <span className="t-card__exp" style={{ marginBottom: 0 }}>{t.exp}</span>
                            <span className="subject-teacher-card__cat">{t.category}</span>
                          </div>
                          <h4 className="subject-teacher-card__name">{t.name}</h4>
                          <div className="subject-teacher-card__role">{t.role}</div>
                          <p className="subject-teacher-card__bio">{t.bio}</p>
                          <div className="t-card__awards" style={{ marginBottom: 14 }}>
                            {t.awards.map(a => <span key={a} className="t-card__award">{a}</span>)}
                          </div>
                          <span className="facility-card__more" style={{ marginTop: 0 }}>
                            Pedagog profilini ochish <ArrowRight size={14} />
                          </span>
                        </div>
                      </Link>
                    </StaggerItem>
                  ))}
                </StaggerGrid>
              </Reveal>
            </div>

            {/* Sidebar */}
            <aside className="subject-sidebar">
              <MotionCard className="subject-meta-card" hoverY={-3}>
                <h3 className="subject-meta-card__title">Dars ma'lumotlari</h3>
                <div className="subject-meta-list">
                  <div className="subject-meta-row">
                    <BookOpen size={17} />
                    <div>
                      <span>Sinflar</span>
                      <strong>{subject.grades}</strong>
                    </div>
                  </div>
                  <div className="subject-meta-row">
                    <Clock size={17} />
                    <div>
                      <span>Yuklama</span>
                      <strong>{subject.schedule}</strong>
                    </div>
                  </div>
                  <div className="subject-meta-row">
                    <MapPin size={17} />
                    <div>
                      <span>Xonalar</span>
                      <strong>{subject.room}</strong>
                    </div>
                  </div>
                </div>

                <div className="modal-section-label" style={{ marginTop: 22 }}>
                  <Award size={14} /> Qo'shimcha to'garaklar
                </div>
                <div className="modal-chips" style={{ marginBottom: 24 }}>
                  {subject.clubs.map(c => (
                    <span key={c} className="modal-chip">{c}</span>
                  ))}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <Link to="/admissions" className="btn btn-gold" style={{ justifyContent: 'center' }}>
                    Qabulga yozilish <ArrowRight size={15} />
                  </Link>
                  <Link to="/education" className="btn btn-ghost" style={{ justifyContent: 'center' }}>
                    <ArrowLeft size={15} /> Barcha fanlar
                  </Link>
                </div>
              </MotionCard>

              <Reveal className="article-sidebar">
                <h3 className="article-sidebar__title">Boshqa yo'nalishlar</h3>
                <div className="article-sidebar__list">
                  {otherSubjects.map(other => {
                    const OtherIcon = other.icon;
                    return (
                      <motion.div key={other.slug} whileHover={{ x: 4 }} transition={cardHoverSpring}>
                        <Link to={`/education/${other.slug}`} className="article-sidebar__item">
                          <span className="article-sidebar__icon"><OtherIcon size={18} /></span>
                          <div>
                            <span className="news__item-cat">{other.tag}</span>
                            <strong>{other.title}</strong>
                            <small>{other.grades}</small>
                          </div>
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
