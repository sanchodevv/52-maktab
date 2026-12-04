import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, ExternalLink, CheckCircle2 } from 'lucide-react';
import { schoolContact } from '../data/school';
import { apiFetch } from '../api/client';
import SocialLinks from './SocialLinks';
import { Reveal } from './MotionPrimitives';
import { cardHoverSpring, EASE_OUT } from '../utils/motion';

const contactInfo = [
  {
    icon: MapPin,
    label: "Manzil",
    value: schoolContact.address,
    href: schoolContact.mapsUrl,
    external: true,
  },
  { icon: Phone, label: "Telefon",   value: schoolContact.phone, href: schoolContact.phoneHref, external: false },
  { icon: Mail,  label: "Pochta",    value: schoolContact.email, href: schoolContact.emailHref, external: false },
  { icon: Clock, label: "Ish vaqti", value: schoolContact.hours },
];

const subjectLabels: Record<string, string> = {
  qabul: "O'quvchi qabuli",
  teachers: "O'qituvchilar bilan bog'lanish",
  events: "Tadbirlar haqida",
  other: "Boshqa savol",
};

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', subject: '', message: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const name = form.name.trim();
    const phone = form.phone.trim();
    const message = form.message.trim();

    if (name.length < 2) {
      setError("Iltimos, to'liq ismingizni kiriting.");
      return;
    }
    if (phone.replace(/\D/g, '').length < 9) {
      setError("Iltimos, to'g'ri telefon raqamini kiriting (kamida 9 ta raqam).");
      return;
    }
    if (!form.subject) {
      setError("Iltimos, murojaat mavzusini tanlang.");
      return;
    }
    if (message.length < 5) {
      setError("Iltimos, xabar matnini batafsilroq yozing.");
      return;
    }

    setError('');
    setLoading(true);
    try {
      await apiFetch('/api/contact', {
        method: 'POST',
        body: JSON.stringify({
          name,
          phone,
          subject: subjectLabels[form.subject] || form.subject,
          message,
        }),
      });
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Serverga ulanib bo'lmadi. Qayta urinib ko'ring.");
    } finally {
      setLoading(false);
    }
  };

  const mailtoHref = `mailto:${schoolContact.email}?subject=${encodeURIComponent(
    `[Sayt murojaati] ${subjectLabels[form.subject] || form.subject}`
  )}&body=${encodeURIComponent(
    `Ism: ${form.name}\nTelefon: ${form.phone}\n\nXabar:\n${form.message}`
  )}`;

  return (
    <section id="contact" className="contact">
      <div className="container">
        <Reveal className="contact__card">
          {/* LEFT — info */}
          <div className="contact__left">
            <Mail className="contact__left-watermark" size={260} strokeWidth={1} aria-hidden />
            <div className="contact__left-eyebrow">Aloqa</div>
            <h2 className="contact__left-title">
              Biz bilan<br />bog'laning
            </h2>

            {contactInfo.map(info => {
              const Icon = info.icon;
              return (
                <motion.div
                  key={info.label}
                  className="contact__info-item"
                  whileHover={{ x: 4 }}
                  transition={cardHoverSpring}
                >
                  <div className="contact__info-icon"><Icon size={18} /></div>
                  <div>
                    <div className="contact__info-label">{info.label}</div>
                    <div className="contact__info-val">
                      {info.href ? (
                        <a
                          href={info.href}
                          target={info.external ? "_blank" : undefined}
                          rel={info.external ? "noopener noreferrer" : undefined}
                          className="contact__info-link"
                        >
                          {info.value}
                          {info.external && <ExternalLink size={13} style={{ marginLeft: 6, opacity: 0.7 }} />}
                        </a>
                      ) : (
                        info.value
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}

            <SocialLinks containerClass="contact__social" buttonClass="contact__social-btn" />
          </div>

          {/* RIGHT — form */}
          <div className="contact__right">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  className="contact__success"
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: EASE_OUT }}
                >
                  <div className="contact__success-icon">
                    <CheckCircle2 size={56} strokeWidth={1.6} />
                  </div>
                  <h3>Xabaringiz yuborildi!</h3>
                  <p>
                    Rahmat, <strong>{form.name}</strong>. Murojaatingiz maktab ma'lumotlar bazasiga saqlandi va mas'ullarga yuborildi.
                  </p>
                  <div className="contact__success-actions">
                    <a href={mailtoHref} className="btn btn-gold">
                      <Mail size={16} /> Pochta orqali yuborish
                    </a>
                    <button
                      type="button"
                      className="btn btn-ghost"
                      onClick={() => { setSubmitted(false); setForm({ name: '', phone: '', subject: '', message: '' }); }}
                    >
                      Yana xabar yuborish
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3 className="contact__form-title">Xabar yuborish</h3>
                  <form className="contact__form" onSubmit={handleSubmit} noValidate>
                    {error && <div className="contact__error" role="alert">{error}</div>}
                    <div className="contact__form-row">
                      <div className="contact__field">
                        <label htmlFor="contact-name">Ismingiz *</label>
                        <input
                          id="contact-name"
                          type="text"
                          placeholder="To'liq ismingiz"
                          value={form.name}
                          onChange={e => setForm({ ...form, name: e.target.value })}
                          required
                        />
                      </div>
                      <div className="contact__field">
                        <label htmlFor="contact-phone">Telefon raqam *</label>
                        <input
                          id="contact-phone"
                          type="tel"
                          placeholder="+998 90 123-45-67"
                          value={form.phone}
                          onChange={e => setForm({ ...form, phone: e.target.value })}
                          required
                        />
                      </div>
                    </div>
                    <div className="contact__field">
                      <label htmlFor="contact-subject">Mavzu *</label>
                      <select
                        id="contact-subject"
                        value={form.subject}
                        onChange={e => setForm({ ...form, subject: e.target.value })}
                        required
                      >
                        <option value="">Mavzuni tanlang</option>
                        <option value="qabul">O'quvchi qabuli</option>
                        <option value="teachers">O'qituvchilar bilan bog'lanish</option>
                        <option value="events">Tadbirlar haqida</option>
                        <option value="other">Boshqa savol</option>
                      </select>
                    </div>
                    <div className="contact__field">
                      <label htmlFor="contact-message">Xabar *</label>
                      <textarea
                        id="contact-message"
                        placeholder="Xabaringizni yozing..."
                        rows={5}
                        value={form.message}
                        onChange={e => setForm({ ...form, message: e.target.value })}
                        required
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
                      {loading ? <span className="contact__spinner" /> : <><Send size={16} /> Yuborish</>}
                    </motion.button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
