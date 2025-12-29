import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="bg-light">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 min-h-[600px]">
          <div className="flex flex-col justify-center px-6 sm:px-12 lg:px-16 py-16 lg:py-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="font-heading font-bold text-5xl sm:text-6xl lg:text-7xl text-dark leading-tight mb-6">
                Dental Office Designs as{' '}
                <span className="text-primary">Unique</span> as You Are
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl text-dark/80 mb-8 leading-relaxed"
            >
              Innovative, efficient, and compliant designs that inspire trust.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button className="bg-primary text-white px-8 py-4 rounded-none font-semibold uppercase text-sm hover:bg-primary/90 transition-colors">
                Request Consultation
              </button>
              <button className="border-2 border-primary text-primary px-8 py-4 rounded-none font-semibold uppercase text-sm hover:bg-primary hover:text-white transition-colors">
                View Portfolio
              </button>
            </motion.div>
          </div>

          <div className="relative h-full min-h-[400px] lg:min-h-[600px]">
            <img
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1200&auto=format&fit=crop"
              alt="Modern dental clinic interior"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-light/20 to-transparent"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
