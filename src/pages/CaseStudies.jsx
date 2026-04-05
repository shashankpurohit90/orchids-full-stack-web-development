import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ExternalLink, Globe, Smartphone, Cloud, Brain, TrendingUp } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import SectionHeading from '../components/SectionHeading'

const projects = [
  {
    title: 'RetailEase - E-Commerce Platform',
    client: 'Regional Retail Chain, Indore',
    category: 'Web Development',
    icon: Globe,
    color: 'from-blue-500 to-cyan-400',
    desc: 'Built a full-featured e-commerce platform enabling a traditional retailer to sell online, resulting in 40% revenue growth within 6 months.',
    results: ['40% Revenue Increase', '3x Online Orders', '2.5s Avg Load Time', '15K Monthly Visitors'],
    tech: ['React', 'Node.js', 'MongoDB', 'AWS'],
  },
  {
    title: 'MediTrack - Clinic Management',
    client: 'Multi-Specialty Clinic, Bhopal',
    category: 'Mobile App',
    icon: Smartphone,
    color: 'from-purple-500 to-pink-400',
    desc: 'Developed a comprehensive clinic management app with appointment booking, patient records, and billing — reducing admin overhead by 60%.',
    results: ['60% Less Admin Work', '4.8 App Rating', '500+ Daily Users', '50% Faster Billing'],
    tech: ['React Native', 'Firebase', 'Node.js', 'Stripe'],
  },
  {
    title: 'CloudShift - Infrastructure Migration',
    client: 'Manufacturing Company, Nagpur',
    category: 'Cloud Solutions',
    icon: Cloud,
    color: 'from-teal-500 to-green-400',
    desc: 'Migrated legacy on-premise systems to AWS cloud, improving uptime to 99.9% and reducing IT costs by 35%.',
    results: ['99.9% Uptime', '35% Cost Reduction', '5x Faster Backup', 'Zero Data Loss'],
    tech: ['AWS', 'Docker', 'Terraform', 'Jenkins'],
  },
  {
    title: 'SmartBot - Customer Service AI',
    client: 'Insurance Agency, Jaipur',
    category: 'AI & Automation',
    icon: Brain,
    color: 'from-amber-500 to-orange-400',
    desc: 'Deployed an AI-powered chatbot handling 70% of customer queries automatically, improving response time from hours to seconds.',
    results: ['70% Auto-Resolution', '10x Faster Response', '95% Satisfaction', '3 FTEs Saved'],
    tech: ['Python', 'OpenAI', 'FastAPI', 'React'],
  },
  {
    title: 'EduConnect - Learning Platform',
    client: 'Coaching Institute, Lucknow',
    category: 'Web & Mobile',
    icon: Globe,
    color: 'from-indigo-500 to-blue-400',
    desc: 'Created an online learning platform with live classes, recorded lectures, and assessments for 5000+ students.',
    results: ['5000+ Students', '200+ Courses', '92% Completion Rate', '4.7 Play Store Rating'],
    tech: ['Next.js', 'Flutter', 'PostgreSQL', 'WebRTC'],
  },
  {
    title: 'AgriDash - Farm Analytics',
    client: 'Agricultural Cooperative, Nashik',
    category: 'Data & Analytics',
    icon: TrendingUp,
    color: 'from-green-500 to-emerald-400',
    desc: 'Built a real-time analytics dashboard for crop monitoring and yield prediction, helping farmers optimize operations.',
    results: ['20% Yield Increase', '200+ Farms Monitored', 'Real-Time Alerts', 'Weather Integration'],
    tech: ['Python', 'React', 'IoT Sensors', 'TensorFlow'],
  },
]

const testimonials = [
  { quote: 'CoreX transformed our business. We went from zero online presence to 40% of our revenue coming from digital channels.', name: 'Rajesh K.', role: 'Retail Chain Owner, Indore' },
  { quote: 'Their team truly understood our needs. The clinic app saved us hours every day and our patients love it.', name: 'Dr. Priya S.', role: 'Clinic Director, Bhopal' },
  { quote: 'Professional, affordable, and delivered on time. CoreX is exactly what we needed.', name: 'Amit T.', role: 'MD, Manufacturing Co., Nagpur' },
]

export default function CaseStudies() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-28 lg:pt-36 pb-20 relative overflow-hidden">
        <div className="absolute w-96 h-96 rounded-full blur-3xl opacity-10 bg-corex-teal top-20 -right-48" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-corex-accent/10 text-corex-accent border border-corex-accent/20 mb-4"
            >
              Our Work
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight mb-6"
            >
              Real Results for{' '}
              <span className="gradient-text">Real Businesses</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-corex-gray leading-relaxed"
            >
              Explore how we've helped businesses across India unlock growth through smart technology solutions.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {projects.map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: (i % 2) * 0.1 }}
                className="glass rounded-2xl overflow-hidden hover:border-corex-accent/30 transition-all group"
              >
                {/* Project header */}
                <div className={`p-6 bg-gradient-to-r ${project.color} bg-opacity-10`}>
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${project.color} flex items-center justify-center`}>
                      <project.icon size={20} className="text-white" />
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-corex-accent">{project.category}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-1">{project.title}</h3>
                  <p className="text-sm text-corex-gray">{project.client}</p>
                </div>

                <div className="p-6">
                  <p className="text-sm text-corex-gray leading-relaxed mb-4">{project.desc}</p>

                  {/* Results */}
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    {project.results.map((r, j) => (
                      <div key={j} className="bg-white/5 rounded-lg p-3 text-center">
                        <span className="text-xs font-medium text-corex-accent">{r}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t, j) => (
                      <span key={j} className="px-3 py-1 rounded-full text-xs bg-white/5 text-corex-gray border border-white/10">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 lg:py-28 bg-gradient-to-b from-corex-dark to-corex-blue">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="Testimonials"
            title="What Our Clients Say"
            description="Don't just take our word for it — hear from the businesses we've helped transform."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass rounded-2xl p-8"
              >
                <div className="text-3xl text-corex-accent mb-4">"</div>
                <p className="text-sm text-corex-gray leading-relaxed mb-6">{t.quote}</p>
                <div>
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-xs text-corex-gray">{t.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-corex-accent to-corex-purple opacity-90" />
            <div className="relative z-10 px-8 py-16 lg:py-20">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Your Success Story Is Next</h2>
              <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8">
                Let us help you build something amazing. Get in touch to discuss your project.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-corex-blue rounded-xl font-semibold hover:shadow-xl transition-all hover:-translate-y-1"
              >
                Start Your Project <ArrowRight size={18} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  )
}
