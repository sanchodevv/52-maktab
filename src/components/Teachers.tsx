import { useRef, useEffect, useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play, ArrowRight } from 'lucide-react';
import { useTeachersList } from '../api/hooks';
import TeacherPhoto from './TeacherPhoto';
import { Reveal } from './MotionPrimitives';
import { cardHoverSpring } from '../utils/motion';

export default function Teachers() {
  const navigate = useNavigate();
  const teachers = useTeachersList();
  const loopTeachers = [...teachers, ...teachers];
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const velocityBoostRef = useRef(0);
  const draggingRef = useRef(false);
  const movedRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartOffsetRef = useRef(0);

  const [hovered, setHovered] = useState(false);
  const [paused, setPaused] = useState(false);

  const applyTransform = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const half = track.scrollWidth / 2;
    if (half <= 0) return;

    offsetRef.current = ((offsetRef.current % half) + half) % half;
    track.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;
  }, []);

  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(now - lastTime, 48);
      lastTime = now;

      if (!draggingRef.current) {
        if (!paused && !hovered) {
          offsetRef.current += 0.055 * dt;
        }
        if (Math.abs(velocityBoostRef.current) > 0.1) {
          const step = velocityBoostRef.current * 0.14;
          offsetRef.current += step;
          velocityBoostRef.current -= step;
        } else {
          velocityBoostRef.current = 0;
        }
        applyTransform();
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [paused, hovered, applyTransform]);

  const nudge = (dir: number) => {
    const track = trackRef.current;
    const firstCard = track?.firstElementChild as HTMLElement | null;
    const stepSize = firstCard ? firstCard.offsetWidth + 20 : 360;
    velocityBoostRef.current += dir * stepSize;
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    movedRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartOffsetRef.current = offsetRef.current;
    velocityBoostRef.current = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const delta = dragStartXRef.current - e.clientX;
    if (Math.abs(delta) > 6) movedRef.current = true;
    offsetRef.current = dragStartOffsetRef.current + delta;
    applyTransform();
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const openTeacher = (id: number) => {
    if (movedRef.current) return;
    navigate(`/teachers/${id}`);
  };

  return (
    <section id="teachers" className="teachers">
      <div className="container">
        <Reveal className="teachers__header">
          <div>
            <div className="eyebrow">Jamoamiz</div>
            <h2 className="teachers__title">
              Tajribali<br />
              <em>pedagoglar</em>
            </h2>
          </div>
          <div>
            <p className="teachers__subtitle">
              89 nafar o'qituvchidan iborat jamoamiz — har biri o'z sohasining
              ustasi va o'quvchilarning do'sti.
            </p>
            <motion.div style={{ display: 'inline-block', marginTop: 18 }} whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} transition={cardHoverSpring}>
              <Link to="/teachers" className="btn btn-ghost">
                Barcha pedagoglar ({teachers.length}) <ArrowRight size={15} />
              </Link>
            </motion.div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div
            className="teachers__viewport"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={() => setHovered(true)}
            onBlur={() => setHovered(false)}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
          >
            <div className="teachers__track" ref={trackRef}>
              {loopTeachers.map((t, idx) => (
                <motion.div
                  key={`${t.id}-${idx}`}
                  className="t-card t-card--clickable"
                  role="link"
                  tabIndex={0}
                  whileHover={{ y: -9, scale: 1.02, transition: cardHoverSpring }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => openTeacher(t.id)}
                  onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); navigate(`/teachers/${t.id}`); } }}
                >
                  <div className="t-card__media">
                    <TeacherPhoto photo={t.photo} initials={t.initials} name={t.name} size="card" />
                    <div className="t-card__exp t-card__exp--float">{t.exp}</div>
                  </div>
                  <div className="t-card__name">{t.name}</div>
                  <div className="t-card__role">{t.role}</div>
                  <p className="t-card__quote">"{t.quote}"</p>
                  <div className="t-card__awards">
                    {t.awards.map(a => <span key={a} className="t-card__award">{a}</span>)}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="teachers__controls">
          <div className="teachers__nav">
            <motion.button whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }} type="button" className="teachers__nav-btn" onClick={() => nudge(-1)} aria-label="Oldingi pedagog">
              <ChevronLeft size={20} />
            </motion.button>
            <motion.button whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }} type="button" className="teachers__nav-btn" onClick={() => nudge(1)} aria-label="Keyingi pedagog">
              <ChevronRight size={20} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              type="button"
              className="teachers__nav-btn"
              onClick={() => setPaused(p => !p)}
              aria-label={paused ? "Slayderni davom ettirish" : "Slayderni to'xtatish"}
            >
              {paused ? <Play size={16} /> : <Pause size={16} />}
            </motion.button>
          </div>
          <span className="teachers__hint">
            {paused ? "To'xtatilgan" : hovered ? "Ko'rish uchun pauza" : "Cheksiz aylanuvchi galereya · bosing yoki suring"}
          </span>
        </div>
      </div>
    </section>
  );
}
