import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Globe, Smartphone, Cloud, Brain, ShieldCheck, Headphones, TrendingUp, Users, Zap, CheckCircle } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import SectionHeading from '../components/SectionHeading'

const services = [
  { icon: Globe, title: 'Web Development', desc: 'Custom websites, e-commerce platforms, and web applications built for performance.' },
  { icon: Smartphone, title: 'Mobile Apps', desc: 'Native and cross-platform mobile apps that delight users on every device.' },
  { icon: Cloud, title: 'Cloud Solutions', desc: 'Scalable cloud infrastructure, migration, and managed services for growth.' },
  { icon: Brain, title: 'AI & Automation', desc: 'Smart chatbots, data analytics, and process automation to boost efficiency.' },
  { icon: ShieldCheck, title: 'IT Consulting', desc: 'Strategic technology consulting to align IT investments with business goals.' },
  { icon: Headphones, title: 'Support & AMC', desc: '24/7 maintenance, monitoring, and support to keep your systems running.' },
]

const stats = [
  { number: '150+', label: 'Projects Delivered' },
  { number: '80+', label: 'Happy Clients' },
  { number: '15+', label: 'Cities Served' },
  { number: '98%', label: 'Client Retention' },
]

const whyUs = [
  { icon: TrendingUp, title: 'Affordable Pricing', desc: 'Enterprise-grade solutions at SMB-friendly prices.' },
  { icon: Users, title: 'Local Understanding', desc: 'We understand the unique needs of Tier 2 & 3 businesses.' },
  { icon: Zap, title: 'Fast Delivery', desc: 'Agile methodology ensures quick turnaround on every project.' },
  { icon: Headphones, title: 'Dedicated Support', desc: 'Ongoing support with dedicated account managers.' },
]

function FloatingOrb({ className }) {
  return <div className={`absolute rounded-full blur-3xl opacity-20 ${className}`} />
}

export default function Home() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <FloatingOrb className="w-96 h-96 bg-corex-accent top-20 -left-48 animate-pulse" />
        <FloatingOrb className="w-80 h-80 bg-corex-purple bottom-20 -right-40 animate-pulse" />
        <FloatingOrb className="w-64 h-64 bg-corex-teal top-1/2 left-1/2 -translate-x-1/2 animate-pulse" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-corex-accent/10 text-corex-accent border border-corex-accent/20 mb-6">
                Technology for Bharat
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6"
            >
              Powering India's Next{' '}
              <span className="gradient-text">Wave of Growth</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg lg:text-xl text-corex-gray max-w-2xl mx-auto mb-10 leading-relaxed"
            >
              CoreX delivers affordable, world-class IT solutions to businesses in Tier 2 & Tier 3 cities.
              From custom software to cloud and AI — we make technology accessible for every business.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-corex-accent to-corex-purple rounded-xl text-base font-semibold hover:shadow-xl hover:shadow-corex-accent/25 transition-all duration-300 hover:-translate-y-1"
              >
                Start Your Project <ArrowRight size={18} />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/10 rounded-xl text-base font-semibold hover:bg-white/5 transition-all duration-300"
              >
                Explore Services
              </Link>
            </motion.div>
          </div>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {stats.map((s, i) => (
              <div key={i} className="glass rounded-2xl p-6 text-center hover:border-corex-accent/30 transition-colors">
                <div className="text-3xl lg:text-4xl font-bold gradient-text mb-1">{s.number}</div>
                <div className="text-sm text-corex-gray">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 lg:py-28 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="What We Do"
            title="End-to-End IT Solutions for Growing Businesses"
            description="From idea to deployment and beyond — we offer a complete suite of technology services designed for ambitious businesses."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group glass rounded-2xl p-8 hover:border-corex-accent/30 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-corex-accent/20 to-corex-purple/20 flex items-center justify-center mb-5 group-hover:from-corex-accent/30 group-hover:to-corex-purple/30 transition-colors">
                  <service.icon size={24} className="text-corex-accent" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
                <p className="text-sm text-corex-gray leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-corex-accent font-medium hover:gap-3 transition-all"
            >
              View All Services <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why CoreX */}
      <section className="py-20 lg:py-28 bg-gradient-to-b from-corex-dark to-corex-blue">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="Why CoreX"
            title="Built for Bharat. Built to Scale."
            description="We combine metro-level technical expertise with deep understanding of local business needs."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {whyUs.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex gap-5 glass rounded-2xl p-8 hover:border-corex-accent/30 transition-all"
              >
                <div className="w-12 h-12 shrink-0 rounded-xl bg-gradient-to-br from-corex-accent to-corex-purple flex items-center justify-center">
                  <item.icon size={22} className="text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-1">{item.title}</h3>
                  <p className="text-sm text-corex-gray leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="Industries"
            title="Trusted Across Sectors"
            description="We serve businesses across diverse verticals with tailored technology solutions."
          />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {['Retail & E-Commerce', 'Healthcare & Clinics', 'Education & EdTech', 'Manufacturing', 'Logistics & Transport', 'Real Estate', 'Agriculture & AgriTech', 'Hospitality'].map((industry, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="glass rounded-xl p-5 text-center hover:border-corex-accent/30 hover:-translate-y-1 transition-all duration-300 cursor-default"
              >
                <CheckCircle size={20} className="mx-auto text-corex-teal mb-2" />
                <span className="text-sm font-medium">{industry}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-3xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-corex-accent to-corex-purple opacity-90" />
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjEpIi8+PC9zdmc+')] opacity-50" />
            <div className="relative z-10 px-8 py-16 lg:py-20 text-center">
              <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold mb-4">Ready to Transform Your Business?</h2>
              <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8">
                Let's discuss how CoreX can help your business leapfrog with the right technology.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-corex-blue rounded-xl font-semibold hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                Get a Free Consultation <ArrowRight size={18} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  )
}
