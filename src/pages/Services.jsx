import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Globe, Smartphone, Cloud, Brain, ShieldCheck, Headphones, Database, Code, PenTool, ArrowRight, Check } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import SectionHeading from '../components/SectionHeading'

const services = [
  {
    icon: Globe,
    title: 'Web Development',
    desc: 'Custom websites, web applications, and e-commerce platforms built for speed, scalability, and results.',
    features: ['Business Websites & Landing Pages', 'E-Commerce (Shopify, Custom)', 'Progressive Web Apps (PWAs)', 'Admin Dashboards & Portals'],
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    desc: 'Native and cross-platform mobile applications that deliver seamless experiences across all devices.',
    features: ['iOS & Android Apps', 'React Native / Flutter', 'App Store Optimization', 'Maintenance & Updates'],
  },
  {
    icon: Cloud,
    title: 'Cloud Solutions',
    desc: 'Migrate, manage, and optimize your cloud infrastructure for performance and cost efficiency.',
    features: ['Cloud Migration (AWS, Azure, GCP)', 'Infrastructure Setup & Management', 'Serverless Architecture', 'Cost Optimization & Monitoring'],
  },
  {
    icon: Brain,
    title: 'AI & Automation',
    desc: 'Leverage artificial intelligence and automation to streamline operations and gain insights.',
    features: ['Custom Chatbots & Virtual Assistants', 'Business Process Automation', 'Data Analytics & Dashboards', 'Predictive Analytics'],
  },
  {
    icon: ShieldCheck,
    title: 'IT Consulting & Strategy',
    desc: 'Strategic guidance to align your technology investments with business goals and growth plans.',
    features: ['Technology Roadmap Planning', 'Digital Transformation Strategy', 'Vendor Selection & Management', 'IT Audit & Assessment'],
  },
  {
    icon: Database,
    title: 'ERP & CRM Solutions',
    desc: 'Implement and customize ERP/CRM systems to streamline your business processes.',
    features: ['Custom ERP Development', 'CRM Implementation', 'Third-Party Integrations', 'Data Migration & Training'],
  },
  {
    icon: PenTool,
    title: 'UI/UX Design',
    desc: 'Research-driven design that creates intuitive, beautiful digital experiences users love.',
    features: ['User Research & Testing', 'Wireframing & Prototyping', 'Visual Design & Branding', 'Design System Creation'],
  },
  {
    icon: Headphones,
    title: 'Support & AMC',
    desc: 'Ongoing maintenance, monitoring, and support services to keep your systems running smoothly.',
    features: ['24/7 Technical Support', 'Performance Monitoring', 'Security Updates & Patches', 'Regular Health Checkups'],
  },
  {
    icon: Code,
    title: 'API & Integration',
    desc: 'Connect your systems, automate workflows, and unlock data with custom API development.',
    features: ['REST & GraphQL APIs', 'Payment Gateway Integration', 'Third-Party API Integration', 'Webhook & Event Systems'],
  },
]

const process = [
  { step: '01', title: 'Discovery', desc: 'We understand your business, challenges, goals, and target audience.' },
  { step: '02', title: 'Strategy', desc: 'We design a tailored solution roadmap with clear timelines and milestones.' },
  { step: '03', title: 'Development', desc: 'Agile sprints with regular demos ensure you see progress every week.' },
  { step: '04', title: 'Launch', desc: 'Thorough testing, deployment, and handover with complete documentation.' },
  { step: '05', title: 'Support', desc: 'Ongoing maintenance, updates, and optimization for long-term success.' },
]

export default function Services() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-28 lg:pt-36 pb-20 relative overflow-hidden">
        <div className="absolute w-96 h-96 rounded-full blur-3xl opacity-10 bg-corex-purple top-20 -left-48" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-corex-accent/10 text-corex-accent border border-corex-accent/20 mb-4"
            >
              Our Services
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight mb-6"
            >
              Complete IT Solutions{' '}
              <span className="gradient-text">Under One Roof</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-corex-gray leading-relaxed"
            >
              From websites to AI, cloud to mobile — we handle every aspect of your technology needs so you can focus on growing your business.
            </motion.p>
          </div>
        </div>
      </section>

      {/* All Services */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5 }}
                className="glass rounded-2xl p-8 lg:p-10 hover:border-corex-accent/30 transition-all group"
              >
                <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                  <div className="w-14 h-14 shrink-0 rounded-xl bg-gradient-to-br from-corex-accent to-corex-purple flex items-center justify-center group-hover:shadow-lg group-hover:shadow-corex-accent/25 transition-shadow">
                    <service.icon size={26} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                    <p className="text-corex-gray leading-relaxed mb-4">{service.desc}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {service.features.map((f, j) => (
                        <div key={j} className="flex items-center gap-2 text-sm">
                          <Check size={14} className="text-corex-teal shrink-0" />
                          <span className="text-corex-gray">{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 lg:py-28 bg-gradient-to-b from-corex-dark to-corex-blue">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="Our Process"
            title="How We Work"
            description="A proven, transparent process that keeps you informed and in control at every step."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {process.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass rounded-2xl p-6 text-center relative"
              >
                <div className="text-3xl font-bold gradient-text mb-3">{p.step}</div>
                <h3 className="text-base font-semibold mb-2">{p.title}</h3>
                <p className="text-sm text-corex-gray">{p.desc}</p>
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
            className="relative rounded-3xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-corex-accent to-corex-purple opacity-90" />
            <div className="relative z-10 px-8 py-16 lg:py-20 text-center">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Not Sure What You Need?</h2>
              <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8">
                No worries! Book a free 30-minute consultation and we'll help you identify the right solution for your business.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-corex-blue rounded-xl font-semibold hover:shadow-xl transition-all hover:-translate-y-1"
              >
                Book Free Consultation <ArrowRight size={18} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  )
}
