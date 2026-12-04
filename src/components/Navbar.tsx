import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, X, GraduationCap } from 'lucide-react';

const navItems = [
  { label: "Maktab haqida", to: "/about" },
  { label: "Ta'lim",        to: "/education" },
  { label: "Pedagoglar",    to: "/teachers" },
  { label: "Yangiliklar",   to: "/news" },
  { label: "Galereya",      to: "/gallery" },
  { label: "Aloqa",         to: "/contact" },
];

export default function Navbar() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const go = (to: string) => {
    setOpen(false);
    navigate(to);
  };

  return (
    <header className={`nav ${solid || !isHome ? 'nav--solid' : 'nav--transparent'}`}>
      <div className="container nav__wrap">
        <div className="nav__inner">
          {/* Logo */}
          <Link className="nav__logo" to="/" onClick={() => setOpen(false)}>
            <div className="nav__logo-num">
              <span>52</span>
            </div>
            <div className="nav__logo-text">
              <span className="nav__logo-name">52-sonli maktab</span>
              <span className="nav__logo-sub">
                <GraduationCap size={11} /> Umumta'lim muassasasi
              </span>
            </div>
          </Link>

          {/* Desktop links pill */}
          <nav className="nav__pill" aria-label="Asosiy navigatsiya">
            <ul className="nav__links">
              {navItems.map(n => (
                <li key={n.to}>
                  <NavLink
                    to={n.to}
                    className={({ isActive }) => `nav__link ${isActive ? 'nav__link--active' : ''}`}
                  >
                    {n.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* CTA */}
          <div className="nav__actions">
            <Link to="/admissions" className="btn btn-gold nav__cta">
              Qabul 2026 <ArrowRight size={15} />
            </Link>
          </div>

          {/* Burger */}
          <button
            className="nav__burger"
            onClick={() => setOpen(o => !o)}
            aria-label="Menyu"
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <><span /><span /><span /></>}
          </button>
        </div>

        {/* Mobile */}
        <div className={`nav__mobile ${open ? 'nav__mobile--open' : ''}`}>
          <NavLink
            to="/"
            end
            onClick={() => setOpen(false)}
            className={({ isActive }) => (isActive ? 'nav__mobile-link--active' : '')}
          >
            Bosh sahifa
          </NavLink>
          {navItems.map(n => (
            <NavLink
              key={n.to}
              to={n.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) => (isActive ? 'nav__mobile-link--active' : '')}
            >
              {n.label}
            </NavLink>
          ))}
          <button className="btn btn-gold" style={{ marginTop: 12, justifyContent: 'center' }} onClick={() => go('/admissions')}>
            Qabul 2026 <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </header>
  );
}
