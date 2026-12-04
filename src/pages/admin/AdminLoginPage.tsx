import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, Mail, ArrowRight, ArrowLeft } from 'lucide-react';
import { apiFetch, getAuthToken, setAuthToken } from '../../api/client';
import { EASE_OUT, cardHoverSpring } from '../../utils/motion';

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!getAuthToken()) return;
    apiFetch('/api/auth/me', { auth: true })
      .then(() => navigate('/admin', { replace: true }))
      .catch(() => setAuthToken(null));
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await apiFetch<{ token: string }>('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      setAuthToken(data.token);
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Kirishda xatolik yuz berdi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="admin-login">
      <div className="container admin-login__wrap">
        <motion.div
          className="admin-login__card"
          initial={{ opacity: 0, y: 28, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
        >
          <div className="admin-login__head">
            <div className="nav__logo-num" style={{ width: 48, height: 48, fontSize: 20 }}>52</div>
            <div>
              <div className="eyebrow" style={{ marginBottom: 4 }}>Boshqaruv tizimi</div>
              <h1 className="admin-login__title">Admin panelga kirish</h1>
            </div>
          </div>

          <form className="contact__form" onSubmit={handleSubmit}>
            {error && <div className="contact__error" role="alert">{error}</div>}
            <div className="contact__field">
              <label htmlFor="admin-email"><Mail size={12} style={{ marginRight: 6 }} /> Elektron pochta</label>
              <input
                id="admin-email"
                type="email"
                placeholder="admin@maktab52.uz"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="contact__field">
              <label htmlFor="admin-pass"><Lock size={12} style={{ marginRight: 6 }} /> Parol</label>
              <input
                id="admin-pass"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />
            </div>

            <motion.button
              type="submit"
              className="btn btn-gold contact__submit"
              disabled={loading}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={cardHoverSpring}
            >
              {loading ? <span className="contact__spinner" /> : <>Kirish <ArrowRight size={16} /></>}
            </motion.button>
          </form>

          <div className="admin-login__foot">
            <Link to="/" className="btn btn-ghost" style={{ width: '100%', justifyContent: 'center' }}>
              <ArrowLeft size={15} /> Saytga qaytish
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
