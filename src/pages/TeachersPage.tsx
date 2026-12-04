import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import TeacherPhoto from '../components/TeacherPhoto';
import { Reveal } from '../components/MotionPrimitives';
import { cardHoverSpring, EASE_OUT } from '../utils/motion';
import { teacherDepartments } from '../data/teachers';
import { useTeachersList } from '../api/hooks';

export default function TeachersPage() {
  const teachers = useTeachersList();
  const [dept, setDept] = useState("Barchasi");
  const [query, setQuery] = useState("");

  const filtered = teachers.filter(t => {
    const matchDept = dept === "Barchasi" || t.department === dept;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      t.name.toLowerCase().includes(q) ||
      t.role.toLowerCase().includes(q) ||
      t.department.toLowerCase().includes(q);
    return matchDept && matchQuery;
  });

  return (
    <>
      <PageHeader
        eyebrow="Pedagoglar jamoasi"
        title="Tajribali"
        accent="ustozlar"
        description="89 nafar o'qituvchidan iborat jamoamizning yetakchi fan mutaxassislari, olimpiada murabbiylari va sinf rahbarlari."
        crumb="Pedagoglar"
      />

      <section className="section-cream">
        <div className="container">
          <Reveal className="filter-toolbar">
            <div className="filter-pills">
              {teacherDepartments.map(d => (
                <motion.button
                  key={d}
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  transition={cardHoverSpring}
                  className={`gallery__filter ${dept === d ? 'gallery__filter--active' : ''}`}
                  onClick={() => setDept(d)}
                >
                  {d}
                </motion.button>
              ))}
            </div>

            <div className="search-box">
              <Search size={16} />
              <input
                type="search"
                placeholder="Ism yoki fan bo'yicha qidirish..."
                value={query}
                onChange={e => setQuery(e.target.value)}
                aria-label="Pedagoglarni qidirish"
              />
            </div>
          </Reveal>

          {filtered.length === 0 ? (
            <Reveal className="empty-state">
              <p>Qidiruv bo'yicha pedagog topilmadi.</p>
              <button type="button" className="btn btn-ghost" onClick={() => { setDept("Barchasi"); setQuery(""); }}>
                Filtrlarni tozalash
              </button>
            </Reveal>
          ) : (
            <motion.div layout className="teachers-grid">
              <AnimatePresence mode="popLayout">
                {filtered.map(t => (
                  <motion.div
                    key={t.id}
                    layout
                    initial={{ opacity: 0, y: 34, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.45, ease: EASE_OUT }}
                    whileHover={{ y: -9, scale: 1.02, transition: cardHoverSpring }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Link to={`/teachers/${t.id}`} className="t-card t-card--grid">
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
                      <span className="t-card__more">
                        Profilni ko'rish <ArrowRight size={14} />
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>
    </>
  );
}
