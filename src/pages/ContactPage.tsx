import { motion } from 'framer-motion';
import PageHeader from '../components/PageHeader';
import Contact from '../components/Contact';
import { MotionCard } from '../components/MotionPrimitives';
import { cardHoverSpring } from '../utils/motion';

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Bog'lanish"
        title="Biz bilan"
        accent="aloqa"
        description="Savollaringiz, takliflaringiz yoki qabul masalalari bo'yicha murojaat qiling — qabulxonamiz dushanbadan shanbagacha ochiq."
        crumb="Aloqa"
      />

      <Contact />

      <section className="section-cream" style={{ paddingTop: 0 }}>
        <div className="container">
          <MotionCard className="map-card" hoverY={-3}>
            <div className="map-card__head">
              <div>
                <div className="eyebrow" style={{ marginBottom: 6 }}>Joylashuv</div>
                <h3 className="schedule-card__title" style={{ marginBottom: 0 }}>
                  Toshkent shahri, Mirzo Ulug'bek tumani
                </h3>
              </div>
              <motion.a
                href="https://maps.google.com/?q=Tashkent+Mirzo+Ulugbek+Olmachi+15"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-dark"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={cardHoverSpring}
              >
                Google Maps'da ochish
              </motion.a>
            </div>
            <div className="map-card__frame">
              <iframe
                title="52-sonli maktab xaritasi"
                src="https://www.openstreetmap.org/export/embed.html?bbox=69.315%2C41.315%2C69.355%2C41.345&layer=mapnik"
                loading="lazy"
              />
            </div>
          </MotionCard>
        </div>
      </section>
    </>
  );
}
