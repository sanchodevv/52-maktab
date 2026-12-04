import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowUp } from 'lucide-react';
import { schoolContact } from '../data/school';
import SocialLinks from './SocialLinks';

const links = {
  maktab: [
    { label: "Bosh sahifa",     to: "/" },
    { label: "Maktab haqida",   to: "/about" },
    { label: "Pedagoglar",      to: "/teachers" },
    { label: "Yangiliklar",     to: "/news" },
    { label: "Galereya",        to: "/gallery" },
  ],
  talim: [
    { label: "O'quv dasturlari",    to: "/education" },
    { label: "To'garaklar jadvali", to: "/education" },
    { label: "Qabul 2026–2027",     to: "/admissions" },
    { label: "Aloqa va Xarita",     to: "/contact" },
  ],
};

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="footer">
      {/* CTA Banner */}
      <div className="footer__cta">
        <div className="container footer__cta-inner">
          <div>
            <h3 className="footer__cta-title">O'quvchingizni maktabimizga qabul qiling!</h3>
            <p className="footer__cta-sub">2026-2027 o'quv yili uchun qabul boshlandi. Joylar cheklangan.</p>
          </div>
          <Link to="/admissions" className="btn btn-dark">
            Qabulga yozilish
          </Link>
        </div>
      </div>

      <div className="footer__main">
        <div className="container footer__grid">
          {/* Brand */}
          <div>
            <Link to="/" className="footer__logo">
              <div className="footer__logo-num">52</div>
              <div>
                <div className="footer__logo-name">52-sonli maktab</div>
                <div className="footer__logo-sub">Umumta'lim maktabi</div>
              </div>
            </Link>
            <p className="footer__desc">
              1993-yildan buyon sifatli ta'lim va tarbiya berib kelayotgan Toshkent shahrining yetakchi maktablaridan biri.
            </p>
            <SocialLinks containerClass="footer__socials" buttonClass="footer__social-btn" />
          </div>

          {/* Links — Maktab */}
          <div>
            <h4 className="footer__col-title">Maktab</h4>
            <ul className="footer__links">
              {links.maktab.map(l => (
                <li key={l.label}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links — Ta'lim */}
          <div>
            <h4 className="footer__col-title">Ta'lim va Qabul</h4>
            <ul className="footer__links">
              {links.talim.map(l => (
                <li key={l.label}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="footer__col-title">Aloqa</h4>
            <div className="footer__contact-list">
              <div className="footer__contact-row">
                <MapPin size={16} />
                <span>{schoolContact.address}</span>
              </div>
              <div className="footer__contact-row">
                <Phone size={16} />
                <a href={schoolContact.phoneHref}>{schoolContact.phone}</a>
              </div>
              <div className="footer__contact-row">
                <Mail size={16} />
                <a href={schoolContact.emailHref}>{schoolContact.email}</a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="container footer__bottom">
          <p className="footer__copy">© {new Date().getFullYear()} 52-sonli umumta'lim maktabi. Barcha huquqlar himoyalangan.</p>
          <button className="footer__top-btn" onClick={scrollTop} aria-label="Yuqoriga">
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  );
}
