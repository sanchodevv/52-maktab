import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { EASE_OUT, cardHoverSpring } from '../utils/motion';

export default function NotFoundPage() {
  return (
    <section className="not-found">
      <div className="container not-found__inner">
        <motion.div
          className="not-found__code"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
        >
          404
        </motion.div>
        <motion.h1
          className="not-found__title"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT }}
        >
          Sahifa topilmadi
        </motion.h1>
        <motion.p
          className="not-found__desc"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.14, ease: EASE_OUT }}
        >
          Siz qidirayotgan sahifa mavjud emas yoki boshqa manzilga ko'chirilgan.
        </motion.p>
        <motion.div
          style={{ display: 'inline-block' }}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2, ease: EASE_OUT }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
        >
          <Link to="/" className="btn btn-gold" style={{ transition: `background 0.25s ${cardHoverSpring.type}` }}>
            <ArrowLeft size={16} /> Bosh sahifaga qaytish
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
