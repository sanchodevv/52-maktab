import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ChevronDown, FileCheck2, Send, Mail } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { Reveal, StaggerGrid, StaggerItem, MotionCard } from '../components/MotionPrimitives';
import { cardHoverSpring, EASE_OUT } from '../utils/motion';
import { admissionSteps, requiredDocuments, admissionFaq } from '../data/admissions';
import { schoolContact } from '../data/school';
import { apiFetch } from '../api/client';

export default function AdmissionsPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [form, setForm] = useState({
    studentName: '',
    grade: '',
    parentName: '',
    phone: '',
    note: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.studentName.trim().length < 2 || form.parentName.trim().length < 2) {
      setError("Iltimos, o'quvchi va ota-ona ismini to'liq kiriting.");
      return;
    }
    if (!form.grade) {
      setError("Iltimos, sinfni tanlang.");
      return;
    }
    if (form.phone.replace(/\D/g, '').length < 9) {
      setError("Iltimos, to'g'ri telefon raqamini kiriting.");
      return;
    }
    setError('');
    setLoading(true);
    try {
      await apiFetch('/api/admissions', {
        method: 'POST',
        body: JSON.stringify(form),
      });
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Serverga ulanib bo'lmadi. Qayta urinib ko'ring.");
    } finally {
      setLoading(false);
    }
  };

  const mailtoHref = `mailto:${schoolContact.email}?subject=${encodeURIComponent(
    `[Qabul 2026-2027] ${form.studentName} (${form.grade})`
  )}&body=${encodeURIComponent(
    `O'quvchi: ${form.studentName}\nSinf: ${form.grade}\nOta-ona: ${form.parentName}\nTelefon: ${form.phone}\nIzoh: ${form.note || '-'}`
  )}`;

  return (
    <>
      <PageHeader
        eyebrow="Qabul 2026–2027"
        title="Maktabga qabul"
        accent="tartibi"
        description="1-sinfdan 11-sinfgacha hujjat topshirish bosqichlari, kerakli hujjatlar ro'yxati va onlayn ro'yxatdan o'tish."
        crumb="Qabul"
      />

      {/* Steps */}
      <section className="section-cream">
        <div className="container">
          <Reveal>
            <div className="eyebrow">Bosqichma-bosqich</div>
            <h2 className="section-title-dark" style={{ marginBottom: 40 }}>Qabul jarayoni</h2>
          </Reveal>

          <StaggerGrid className="timeline-grid">
            {admissionSteps.map(s => (
              <StaggerItem key={s.step} className="timeline-card timeline-card--light" hoverY={-6}>
                <div className="timeline-card__year">{s.step}</div>
                <h3 className="timeline-card__title" style={{ color: 'var(--ink)' }}>{s.title}</h3>
                <p className="timeline-card__desc" style={{ color: 'var(--muted)' }}>{s.desc}</p>
              </StaggerItem>
            ))}
          </StaggerGrid>

          {/* Documents + FAQ */}
          <div className="admissions-split">
            <MotionCard className="docs-box" hoverY={-3}>
              <div className="eyebrow"><FileCheck2 size={14} /> Hujjatlar</div>
              <h3 className="schedule-card__title">Kerakli hujjatlar ro'yxati</h3>
              <ul className="checklist">
                {requiredDocuments.map(doc => (
                  <motion.li key={doc} whileHover={{ x: 4 }} transition={cardHoverSpring}>
                    <CheckCircle2 size={17} />
                    <span>{doc}</span>
                  </motion.li>
                ))}
              </ul>
            </MotionCard>

            <MotionCard className="faq-box" delay={0.08} hoverY={-3}>
              <div className="eyebrow">Savol-javob</div>
              <h3 className="schedule-card__title">Ko'p so'raladigan savollar</h3>
              <div className="faq-list">
                {admissionFaq.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={item.q} className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}>
                      <button
                        type="button"
                        className="faq-item__btn"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                      >
                        <span>{item.q}</span>
                        <ChevronDown size={18} />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.24, ease: EASE_OUT }}
                            style={{ overflow: 'hidden' }}
                          >
                            <p className="faq-item__ans">{item.a}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </MotionCard>
          </div>
        </div>
      </section>

      {/* Application form */}
      <section className="section-cream-alt">
        <div className="container">
          <Reveal className="admission-form-card">
            <div className="admission-form-card__info">
              <div className="eyebrow">Onlayn ariza</div>
              <h2 className="section-title-light">Qabulga yozilish</h2>
              <p style={{ color: 'rgba(246,243,236,0.65)', lineHeight: 1.75, marginTop: 16 }}>
                Dastlabki arizani qoldiring — qabul komissiyasi mutaxassislari suhbat va hujjat topshirish vaqti bo'yicha siz bilan bog'lanishadi.
              </p>
              <div className="admission-form-card__note">
                <strong>Qabul vaqti:</strong>
                <span>Dushanba – Shanba, 09:00 – 17:00</span>
                <span>Telefon: {schoolContact.phone}</span>
              </div>
            </div>

            <div className="admission-form-card__body">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="adm-success"
                    className="contact__success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.28, ease: EASE_OUT }}
                  >
                    <div className="contact__success-icon">
                      <CheckCircle2 size={54} strokeWidth={1.6} />
                    </div>
                    <h3>Arizangiz qabul qilindi!</h3>
                    <p>
                      <strong>{form.studentName}</strong> ({form.grade}) bo'yicha ariza bazaga saqlandi va qabul komissiyasi Telegram guruhiga yuborildi.
                    </p>
                    <div className="contact__success-actions">
                      <a href={mailtoHref} className="btn btn-gold">
                        <Mail size={16} /> Pochta orqali yuborish
                      </a>
                      <button
                        type="button"
                        className="btn btn-ghost"
                        onClick={() => {
                          setSubmitted(false);
                          setForm({ studentName: '', grade: '', parentName: '', phone: '', note: '' });
                        }}
                      >
                        Yangi ariza
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="adm-form"
                    className="contact__form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                  >
                    {error && <div className="contact__error" role="alert">{error}</div>}
                    <div className="contact__form-row">
                      <div className="contact__field">
                        <label htmlFor="adm-student">O'quvchining F.I.Sh *</label>
                        <input
                          id="adm-student"
                          type="text"
                          placeholder="Masalan: Karimov Asilbek"
                          value={form.studentName}
                          onChange={e => setForm({ ...form, studentName: e.target.value })}
                          required
                        />
                      </div>
                      <div className="contact__field">
                        <label htmlFor="adm-grade">Qaysi sinfga *</label>
                        <select
                          id="adm-grade"
                          value={form.grade}
                          onChange={e => setForm({ ...form, grade: e.target.value })}
                          required
                        >
                          <option value="">Sinfni tanlang</option>
                          <option value="1-sinf">1-sinf (yangi qabul)</option>
                          <option value="2–4-sinflar">2–4-sinflar (boshlang'ich)</option>
                          <option value="5–9-sinflar">5–9-sinflar (o'rta bosqich)</option>
                          <option value="10–11-sinflar">10–11-sinflar (profil sinflar)</option>
                        </select>
                      </div>
                    </div>

                    <div className="contact__form-row">
                      <div className="contact__field">
                        <label htmlFor="adm-parent">Ota-onaning ismi *</label>
                        <input
                          id="adm-parent"
                          type="text"
                          placeholder="To'liq ismingiz"
                          value={form.parentName}
                          onChange={e => setForm({ ...form, parentName: e.target.value })}
                          required
                        />
                      </div>
                      <div className="contact__field">
                        <label htmlFor="adm-phone">Telefon raqam *</label>
                        <input
                          id="adm-phone"
                          type="tel"
                          placeholder="+998 90 123-45-67"
                          value={form.phone}
                          onChange={e => setForm({ ...form, phone: e.target.value })}
                          required
                        />
                      </div>
                    </div>

                    <div className="contact__field">
                      <label htmlFor="adm-note">Qo'shimcha izoh (ixtiyoriy)</label>
                      <textarea
                        id="adm-note"
                        rows={3}
                        placeholder="Ta'lim tili (o'zbek/rus) yoki yo'nalish bo'yicha istagingiz..."
                        value={form.note}
                        onChange={e => setForm({ ...form, note: e.target.value })}
                      />
                    </div>

                    <motion.button
                      type="submit"
                      className="btn btn-gold contact__submit"
                      disabled={loading}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.99 }}
                      transition={cardHoverSpring}
                    >
                      {loading ? <span className="contact__spinner" /> : <><Send size={16} /> Ariza yuborish</>}
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
