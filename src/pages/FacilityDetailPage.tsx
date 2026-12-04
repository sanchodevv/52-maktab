import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Users,
  Clock,
  CheckCircle2,
  Camera,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { Reveal, StaggerGrid, StaggerItem, MotionCard } from '../components/MotionPrimitives';
import { cardHoverSpring, EASE_OUT } from '../utils/motion';
import { useSchoolData } from '../api/hooks';

export default function FacilityDetailPage() {
  const { slug } = useParams();
  const { facilities } = useSchoolData();
  const [photoState, setPhotoState] = useState<{ slug?: string; idx: number }>({ slug, idx: 0 });

  const facility = facilities.find(f => f.slug === slug);
  const photoIdx = photoState.slug === slug ? photoState.idx : 0;

  if (!facility) {
    return (
      <>
        <PageHeader
          eyebrow="Infratuzilma"
          title="Xona yoki bo'lim"
          accent="topilmadi"
          description="So'ralgan maktab xonasi topilmadi."
          crumb="Topilmadi"
        />
        <section className="section-cream">
          <div className="container empty-state">
            <p>Ushbu infratuzilma bo'limi mavjud emas.</p>
            <Link to="/about" className="btn btn-gold">
              <ArrowLeft size={16} /> Maktab haqida sahifasiga qaytish
            </Link>
          </div>
        </section>
      </>
    );
  }

  const Icon = facility.icon;
  const activePhoto = facility.photos[photoIdx] || facility.photos[0];
  const otherFacilities = facilities.filter(f => f.slug !== facility.slug);

  const stepPhoto = (d: number) => {
    setPhotoState({
      slug,
      idx: (photoIdx + d + facility.photos.length) % facility.photos.length,
    });
  };

  return (
    <>
      <PageHeader
        eyebrow={`${facility.count} · Maktab sharoitlari`}
        title={facility.title}
        description={facility.desc}
        crumb={facility.title}
      />

      {/* Photo-first large showcase */}
      <section className="section-cream">
        <div className="container">
          <Reveal className="room-gallery">
            <div className="room-gallery__stage">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${facility.slug}-${photoIdx}`}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.28, ease: EASE_OUT }}
                  style={{ width: '100%', height: '100%' }}
                >
                  {activePhoto.url ? (
                    <img src={activePhoto.url} alt={activePhoto.caption} className="room-gallery__img" />
                  ) : (
                    <div className="room-gallery__placeholder">
                      <div className="room-gallery__placeholder-badge">
                        <Camera size={16} /> Katta formatdagi xona surati ({photoIdx + 1} / {facility.photos.length})
                      </div>
                      <div className="room-gallery__placeholder-icon">
                        <Icon size={64} strokeWidth={1.3} />
                      </div>
                      <strong className="room-gallery__placeholder-title">{activePhoto.caption}</strong>
                      <span>{facility.title} · {facility.location}</span>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              <button
                type="button"
                className="room-gallery__nav room-gallery__nav--prev"
                onClick={() => stepPhoto(-1)}
                aria-label="Oldingi rasm"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                className="room-gallery__nav room-gallery__nav--next"
                onClick={() => stepPhoto(1)}
                aria-label="Keyingi rasm"
              >
                <ChevronRight size={22} />
              </button>

              <div className="room-gallery__bar">
                <span>{activePhoto.caption}</span>
                <strong>{photoIdx + 1} / {facility.photos.length}</strong>
              </div>
            </div>

            <div className="room-gallery__thumbs">
              {facility.photos.map((p, idx) => (
                <motion.button
                  key={p.caption}
                  type="button"
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  transition={cardHoverSpring}
                  className={`room-gallery__thumb ${idx === photoIdx ? 'room-gallery__thumb--active' : ''}`}
                  onClick={() => setPhotoState({ slug, idx })}
                >
                  {p.url ? (
                    <img src={p.url} alt={p.caption} />
                  ) : (
                    <div className="room-gallery__thumb-placeholder">
                      <Icon size={24} strokeWidth={1.6} />
                      <span>0{idx + 1}</span>
                    </div>
                  )}
                  <div className="room-gallery__thumb-caption">{p.caption}</div>
                </motion.button>
              ))}
            </div>
          </Reveal>

          {/* Room Details */}
          <div className="subject-layout" style={{ marginTop: 40 }}>
            <div className="subject-main">
              <MotionCard className="subject-overview" hoverY={-3}>
                <div className="eyebrow">Batafsil ma'lumot</div>
                <h2 className="subject-overview__title" style={{ marginBottom: 14 }}>{facility.title}</h2>
                <p className="subject-overview__text" style={{ marginBottom: 0 }}>{facility.details}</p>
              </MotionCard>

              <Reveal className="subject-block">
                <h3 className="subject-block__title">Jihozlanish va imkoniyatlar</h3>
                <StaggerGrid className="subject-topics">
                  {facility.features.map(feat => (
                    <StaggerItem key={feat} className="subject-topic" hoverY={-3}>
                      <CheckCircle2 size={18} />
                      <span>{feat}</span>
                    </StaggerItem>
                  ))}
                </StaggerGrid>
              </Reveal>
            </div>

            <aside className="subject-sidebar">
              <MotionCard className="subject-meta-card" hoverY={-3}>
                <h3 className="subject-meta-card__title">Xona ko'rsatkichlari</h3>
                <div className="subject-meta-list">
                  <div className="subject-meta-row">
                    <MapPin size={17} />
                    <div>
                      <span>Joylashuvi</span>
                      <strong>{facility.location}</strong>
                    </div>
                  </div>
                  <div className="subject-meta-row">
                    <Users size={17} />
                    <div>
                      <span>Sig'imi</span>
                      <strong>{facility.capacity}</strong>
                    </div>
                  </div>
                  <div className="subject-meta-row">
                    <Clock size={17} />
                    <div>
                      <span>Ish vaqti</span>
                      <strong>{facility.hours}</strong>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 24 }}>
                  <Link to="/admissions" className="btn btn-gold" style={{ justifyContent: 'center' }}>
                    Maktabga tashrif / Qabul <ArrowRight size={15} />
                  </Link>
                  <Link to="/about" className="btn btn-ghost" style={{ justifyContent: 'center' }}>
                    <ArrowLeft size={15} /> Barcha sharoitlar
                  </Link>
                </div>
              </MotionCard>

              <Reveal className="article-sidebar">
                <h3 className="article-sidebar__title">Boshqa xonalar</h3>
                <div className="article-sidebar__list">
                  {otherFacilities.map(other => {
                    const OtherIcon = other.icon;
                    return (
                      <motion.div key={other.slug} whileHover={{ x: 4 }} transition={cardHoverSpring}>
                        <Link to={`/about/rooms/${other.slug}`} className="article-sidebar__item">
                          <span className="article-sidebar__icon"><OtherIcon size={18} /></span>
                          <div>
                            <span className="news__item-cat">{other.count}</span>
                            <strong>{other.title}</strong>
                            <small>{other.location}</small>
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
