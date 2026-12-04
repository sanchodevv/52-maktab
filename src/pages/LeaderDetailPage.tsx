import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  GraduationCap,
  Phone,
  Mail,
  CheckCircle2,
  Quote,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import TeacherPhoto from '../components/TeacherPhoto';
import { Reveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { cardHoverSpring } from '../utils/motion';
import { useSchoolData } from '../api/hooks';

export default function LeaderDetailPage() {
  const { slug } = useParams();
  const { leadership } = useSchoolData();
  const leader = leadership.find(l => l.slug === slug);

  if (!leader) {
    return (
      <>
        <PageHeader
          eyebrow="Ma'muriyat"
          title="Rahbar profili"
          accent="topilmadi"
          description="So'ralgan rahbariyat vakili topilmadi."
          crumb="Topilmadi"
        />
        <section className="section-cream">
          <div className="container empty-state">
            <p>Ushbu rahbar profili mavjud emas.</p>
            <Link to="/about" className="btn btn-gold">
              <ArrowLeft size={16} /> Maktab haqida sahifasiga qaytish
            </Link>
          </div>
        </section>
      </>
    );
  }

  const others = leadership.filter(l => l.slug !== leader.slug);

  return (
    <>
      <PageHeader
        eyebrow="Maktab ma'muriyati"
        title={leader.name}
        description={leader.position}
        crumb={leader.name}
      />

      <section className="section-cream">
        <div className="container">
          <Reveal className="teacher-hero-card">
            <motion.div className="teacher-hero-card__media" whileHover={{ scale: 1.01 }} transition={cardHoverSpring}>
              <TeacherPhoto photo={leader.photo} initials={leader.initials} name={leader.name} size="hero" />
            </motion.div>

            <div className="teacher-hero-card__body">
              <div className="teacher-hero-card__badges">
                <span className="t-card__exp" style={{ marginBottom: 0 }}>{leader.experience}</span>
                <span className="teacher-hero-card__dept">Ma'muriyat</span>
              </div>

              <h2 className="teacher-hero-card__name">{leader.name}</h2>
              <div className="teacher-hero-card__role">{leader.position}</div>

              <blockquote className="teacher-hero-card__quote">
                <Quote size={20} />
                <span>"{leader.quote}"</span>
              </blockquote>

              <p className="teacher-hero-card__bio">{leader.bio}</p>

              <StaggerGrid className="modal-meta-grid" style={{ margin: '24px 0' }}>
                <StaggerItem className="modal-meta-card" hoverY={-3}>
                  <Clock size={16} />
                  <div>
                    <span>Qabul kunlari</span>
                    <strong>{leader.reception}</strong>
                  </div>
                </StaggerItem>
                <StaggerItem className="modal-meta-card" hoverY={-3}>
                  <GraduationCap size={16} />
                  <div>
                    <span>Ma'lumoti</span>
                    <strong>{leader.education}</strong>
                  </div>
                </StaggerItem>
                <StaggerItem className="modal-meta-card" hoverY={-3}>
                  <Phone size={16} />
                  <div>
                    <span>Telefon</span>
                    <strong>{leader.phone}</strong>
                  </div>
                </StaggerItem>
                <StaggerItem className="modal-meta-card" hoverY={-3}>
                  <Mail size={16} />
                  <div>
                    <span>Elektron pochta</span>
                    <strong>{leader.email}</strong>
                  </div>
                </StaggerItem>
              </StaggerGrid>

              <div className="modal-section-label">Asosiy vazifa va vakolatlari</div>
              <ul className="checklist" style={{ marginBottom: 28 }}>
                {leader.responsibilities.map(item => (
                  <motion.li key={item} whileHover={{ x: 4 }} transition={cardHoverSpring}>
                    <CheckCircle2 size={16} />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>

              <div className="modal-actions">
                <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} transition={cardHoverSpring}>
                  <Link to="/contact" className="btn btn-gold">
                    Qabulga yozilish <ArrowRight size={15} />
                  </Link>
                </motion.div>
                <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} transition={cardHoverSpring}>
                  <Link to="/about" className="btn btn-ghost">
                    <ArrowLeft size={15} /> Maktab haqida
                  </Link>
                </motion.div>
              </div>
            </div>
          </Reveal>

          <div style={{ marginTop: 64 }}>
            <Reveal className="section-head" style={{ marginBottom: 28 }}>
              <div>
                <div className="eyebrow">Ma'muriyat</div>
                <h3 className="section-title-dark" style={{ fontSize: 'clamp(24px, 3vw, 34px)' }}>
                  Rahbariyatning boshqa a'zolari
                </h3>
              </div>
              <Link to="/about" className="btn btn-ghost">
                Barcha ma'lumotlar <ArrowRight size={15} />
              </Link>
            </Reveal>

            <StaggerGrid className="leader-grid">
              {others.map(l => (
                <StaggerItem key={l.slug} hoverY={-6}>
                  <Link to={`/about/leadership/${l.slug}`} className="leader-card leader-card--link">
                    <div className="t-card__media">
                      <TeacherPhoto photo={l.photo} initials={l.initials} name={l.name} size="card" />
                      <div className="t-card__exp t-card__exp--float">{l.experience}</div>
                    </div>
                    <h4 className="leader-card__name">{l.name}</h4>
                    <div className="leader-card__pos">{l.position}</div>
                    <p className="leader-card__bio">{l.bio}</p>
                    <div className="leader-card__time">
                      <Clock size={14} /> Qabul: {l.reception}
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>
    </>
  );
}
