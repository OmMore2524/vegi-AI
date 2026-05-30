import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { GlassCard } from '../components/GlassCard';

const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.1 } },
};

export const Landing = () => {
  return (
    <div className="space-y-0 -mx-4 sm:-mx-6 lg:-mx-8">
      {/* ══ Hero Section ══ */}
      <section className="relative pt-12 pb-20 md:pt-24 md:pb-32 overflow-hidden px-6 lg:px-8">
        {/* Background Blobs */}
        <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
          <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px]" />
          <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-secondary/5 rounded-full blur-[80px]" />
          <div className="absolute top-[30%] left-[20%] w-[300px] h-[300px] bg-tertiary/3 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <motion.div className="space-y-8" {...stagger} initial="initial" animate="animate">
            <motion.div {...fadeInUp}>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary-container/40 text-on-secondary-container text-label-caps border border-secondary-container/60">
                <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                Next-Gen Precision AI
              </span>
            </motion.div>

            <motion.h1
              {...fadeInUp}
              className="text-4xl sm:text-5xl lg:text-[64px] font-extrabold leading-[1.08] tracking-tight text-gradient"
            >
              AI-Powered Vegetable Quality Analysis
            </motion.h1>

            <motion.p {...fadeInUp} className="text-on-surface-variant text-lg lg:text-xl max-w-lg leading-relaxed">
              Freshness detection, grading, and disease analysis with laboratory precision. Empowering agriculture through high-fidelity computer vision.
            </motion.p>

            <motion.div {...fadeInUp} className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/analyze"
                className="btn-primary px-8 py-4 rounded-xl text-lg flex items-center gap-2"
              >
                <span className="material-symbols-outlined">barcode_scanner</span>
                Analyze Vegetable
              </Link>
              <Link
                to="/login"
                className="btn-glass px-8 py-4 rounded-xl text-lg flex items-center gap-2"
              >
                <span className="material-symbols-outlined">play_circle</span>
                Watch Demo
              </Link>
            </motion.div>
          </motion.div>

          {/* Hero Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="glass-card rounded-[32px] p-4 ambient-shadow-lg relative overflow-hidden group">
              {/* Placeholder Hero Image */}
              <div className="w-full aspect-[4/3] rounded-3xl bg-gradient-to-br from-primary/10 via-secondary-container/30 to-primary-container/20 flex items-center justify-center overflow-hidden relative">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIyMCIgY3k9IjIwIiByPSIxIiBmaWxsPSJyZ2JhKDAsMTEwLDQ3LDAuMDUpIi8+PC9zdmc+')] opacity-50" />
                <div className="text-center z-10 space-y-4">
                  <span className="material-symbols-outlined text-7xl text-primary/40" style={{ fontVariationSettings: "'FILL' 1" }}>
                    local_florist
                  </span>
                  <p className="text-on-surface-variant/60 font-medium">AI Analysis Preview</p>
                </div>
              </div>

              {/* Floating AI Overlay Cards */}
              <div className="absolute top-8 left-8 space-y-3">
                <div className="glass-floating px-4 py-2 rounded-lg flex items-center gap-3 animate-pulse-soft">
                  <span className="w-2 h-2 rounded-full bg-primary animate-glow" />
                  <span className="font-geist text-xs font-medium tracking-wide">ANALYZING CELLULAR STRUCTURE...</span>
                </div>
                <div className="glass-floating px-4 py-3 rounded-lg flex flex-col gap-1">
                  <span className="text-label-caps text-on-surface-variant text-[10px]">FRESHNESS INDEX</span>
                  <span className="font-geist text-3xl font-bold text-primary">98.4%</span>
                </div>
              </div>

              <div className="absolute bottom-8 right-8">
                <div className="glass-floating p-4 rounded-2xl space-y-3 w-44">
                  <div className="flex justify-between items-center">
                    <span className="text-label-caps text-[10px]">DISEASE RISK</span>
                    <span className="text-primary font-bold text-xs">NONE</span>
                  </div>
                  <div className="h-1 w-full bg-surface-container-highest rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-[5%] rounded-full" />
                  </div>
                  <div className="flex justify-between items-center pt-1">
                    <span className="text-label-caps text-[10px]">GRADE</span>
                    <span className="text-primary font-bold text-sm">PREMIUM A+</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══ Stats Section ══ */}
      <section className="py-16 bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          >
            {[
              { value: '10M+', label: 'Vegetables Scanned' },
              { value: '99.9%', label: 'Accuracy Rate' },
              { value: '500+', label: 'Varieties Identified' },
              { value: '<2s', label: 'Analysis Time' },
            ].map((stat, i) => (
              <motion.div key={i} variants={fadeInUp} className="space-y-2">
                <div className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight">{stat.value}</div>
                <div className="text-on-surface-variant font-medium text-sm uppercase tracking-widest">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══ Features Bento Grid ══ */}
      <section className="py-20 lg:py-28 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center space-y-4 mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-on-surface tracking-tight">
              Comprehensive Biological Intelligence
            </h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto text-lg">
              Beyond simple recognition. We provide a full biochemical and morphological analysis of every harvest.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Feature Card 1 — Large */}
            <GlassCard delay={0.1} className="md:row-span-2 flex flex-col justify-between">
              <div className="space-y-5">
                <div className="w-14 h-14 rounded-2xl bg-primary-container/20 flex items-center justify-center">
                  <span className="material-symbols-outlined text-3xl text-primary">science</span>
                </div>
                <h3 className="text-xl font-bold text-on-surface">Disease Analysis</h3>
                <p className="text-on-surface-variant leading-relaxed">
                  Early detection of fungal, bacterial, and viral pathogens before they become visible to the human eye. Protect your yield with AI surveillance.
                </p>
              </div>
              <div className="mt-6 h-40 rounded-2xl bg-gradient-to-br from-primary/8 via-secondary-container/20 to-transparent flex items-end justify-center overflow-hidden">
                <span className="material-symbols-outlined text-8xl text-primary/15 mb-4" style={{ fontVariationSettings: "'FILL' 1" }}>
                  microbiology
                </span>
              </div>
            </GlassCard>

            {/* Feature Card 2 */}
            <GlassCard delay={0.2} className="flex flex-col gap-4">
              <div className="w-12 h-12 rounded-xl bg-secondary-container/30 flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl text-secondary">filter_center_focus</span>
              </div>
              <h3 className="text-xl font-bold text-on-surface">Vegetable Recognition</h3>
              <p className="text-on-surface-variant text-sm">
                Instant identification of over 500 varieties including regional cultivars and rare heirlooms.
              </p>
            </GlassCard>

            {/* Feature Card 3 */}
            <GlassCard delay={0.3} className="flex flex-col gap-4">
              <div className="w-12 h-12 rounded-xl bg-surface-container-high/60 flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl text-primary">verified</span>
              </div>
              <h3 className="text-xl font-bold text-on-surface">Quality Grading</h3>
              <p className="text-on-surface-variant text-sm">
                Automated grading based on global export standards (Grade A, B, C) with detailed metric reporting.
              </p>
            </GlassCard>

            {/* Feature Card 4 — Wide */}
            <GlassCard delay={0.4} className="md:col-span-2 flex items-center gap-8">
              <div className="flex-1 space-y-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-2xl text-primary">timer</span>
                </div>
                <h3 className="text-xl font-bold text-on-surface">Freshness Detection</h3>
                <p className="text-on-surface-variant text-sm">
                  Real-time estimation of shelf life and peak flavor window using subsurface hydration analysis.
                </p>
              </div>
              <div className="hidden sm:block flex-1 h-32 rounded-2xl bg-gradient-to-r from-primary/5 to-secondary-container/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-6xl text-primary/15 mx-auto block text-center leading-[128px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  spa
                </span>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* ══ Testimonial ══ */}
      <section className="py-20 bg-surface-variant/20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="material-symbols-outlined text-primary text-5xl mb-6 block" style={{ fontVariationSettings: "'FILL' 1" }}>
              format_quote
            </span>
            <blockquote className="text-xl md:text-2xl font-semibold text-on-surface leading-relaxed italic mb-8">
              "Verdant Intelligence has revolutionized our supply chain efficiency. We've reduced vegetable waste by 40% and guaranteed a higher standard of freshness for our global retail partners."
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 rounded-full primary-gradient flex items-center justify-center text-white font-bold text-lg">
                M
              </div>
              <div className="text-left">
                <p className="font-bold text-on-surface">Dr. Marcus Thorne</p>
                <p className="text-sm text-on-surface-variant">Director of Operations, Global Farms Inc.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══ FAQ ══ */}
      <section className="py-20 px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-on-surface text-center mb-12"
          >
            Frequently Asked Questions
          </motion.h2>
          <div className="space-y-4">
            {[
              {
                q: 'How accurate is the disease analysis?',
                a: 'Our AI models are trained on over 5 million lab-verified samples, achieving a diagnostic accuracy of 99.9% for common vegetable pathogens and 94% for rare physiological disorders.',
              },
              {
                q: 'Does it work with standard smartphone cameras?',
                a: 'Yes, our mobile SDK is optimized for modern mobile hardware, utilizing computational photography to enhance sensor data for high-precision grading on the go.',
              },
              {
                q: 'Can it be integrated via API?',
                a: 'Absolutely. We offer a robust REST API and specialized edge-computing modules for seamless integration into sorting facilities and automated packing lines.',
              },
            ].map((faq, i) => (
              <motion.details
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card rounded-2xl group overflow-hidden"
                open={i === 0}
              >
                <summary className="flex justify-between items-center p-6 cursor-pointer list-none hover:bg-white/50 transition-colors select-none">
                  <span className="font-bold text-on-surface pr-4">{faq.q}</span>
                  <span className="material-symbols-outlined text-on-surface-variant group-open:rotate-180 transition-transform flex-shrink-0">
                    expand_more
                  </span>
                </summary>
                <div className="px-6 pb-6 text-on-surface-variant text-sm leading-relaxed border-t border-white/20 pt-4">
                  {faq.a}
                </div>
              </motion.details>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA Section ══ */}
      <section className="py-16 px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto primary-gradient rounded-[40px] p-12 md:p-20 text-center space-y-8 text-white shadow-2xl relative overflow-hidden"
        >
          <div className="absolute inset-0 shimmer opacity-10" />
          <h2 className="text-3xl md:text-5xl font-extrabold relative z-10 tracking-tight">
            Ready to transform your quality control?
          </h2>
          <p className="text-lg md:text-xl opacity-90 max-w-xl mx-auto relative z-10">
            Join thousands of producers and retailers using Vegi to secure the future of fresh food.
          </p>
          <div className="flex flex-wrap justify-center gap-4 relative z-10">
            <Link
              to="/login?mode=register"
              className="bg-white text-primary px-10 py-4 rounded-2xl font-bold text-lg shadow-xl hover:scale-105 transition-transform active:scale-95"
            >
              Get Started Free
            </Link>
            <Link
              to="/login"
              className="border-2 border-white/40 bg-white/10 backdrop-blur-md px-10 py-4 rounded-2xl font-bold text-lg hover:bg-white/20 transition-all"
            >
              Contact Sales
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
};
