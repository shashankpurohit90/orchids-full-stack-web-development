import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Clock, Briefcase, ChevronDown, ArrowRight, Zap, Heart, BookOpen, Coffee, Laptop, Users } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import SectionHeading from '../components/SectionHeading'

const perks = [
  { icon: Laptop, title: 'Flexible Work', desc: 'Hybrid model with work-from-home options.' },
  { icon: BookOpen, title: 'Learning Budget', desc: 'Annual budget for courses, books, and conferences.' },
  { icon: Heart, title: 'Health Insurance', desc: 'Comprehensive health coverage for you and your family.' },
  { icon: Coffee, title: 'Great Culture', desc: 'Fun team events, hackathons, and Friday celebrations.' },
  { icon: Zap, title: 'Fast Growth', desc: 'Clear career paths with regular promotions and raises.' },
  { icon: Users, title: 'Mentorship', desc: 'Learn from experienced mentors in your domain.' },
]

const openings = [
  {
    title: 'Full Stack Developer',
    department: 'Engineering',
    location: 'Indore (Hybrid)',
    type: 'Full-time',
    experience: '2-4 years',
    desc: 'Build and maintain scalable web applications using React, Node.js, and cloud services.',
    requirements: ['Strong React & Node.js skills', 'Database experience (SQL/NoSQL)', 'REST API design', 'Git & CI/CD pipelines'],
  },
  {
    title: 'Mobile App Developer',
    department: 'Engineering',
    location: 'Indore (Hybrid)',
    type: 'Full-time',
    experience: '2-5 years',
    desc: 'Develop cross-platform mobile applications using React Native or Flutter.',
    requirements: ['React Native or Flutter expertise', 'Native iOS/Android experience', 'App Store deployment', 'Performance optimization'],
  },
  {
    title: 'UI/UX Designer',
    department: 'Design',
    location: 'Indore / Remote',
    type: 'Full-time',
    experience: '1-3 years',
    desc: 'Design intuitive user interfaces and create delightful digital experiences for our clients.',
    requirements: ['Figma & design tools proficiency', 'User research & testing', 'Responsive design', 'Design system experience'],
  },
  {
    title: 'DevOps Engineer',
    department: 'Engineering',
    location: 'Indore (Hybrid)',
    type: 'Full-time',
    experience: '3-5 years',
    desc: 'Manage cloud infrastructure, CI/CD pipelines, and ensure high availability of client systems.',
    requirements: ['AWS/Azure/GCP experience', 'Docker & Kubernetes', 'Terraform/CloudFormation', 'Monitoring & alerting'],
  },
  {
    title: 'Business Development Executive',
    department: 'Sales',
    location: 'Indore / Field',
    type: 'Full-time',
    experience: '1-3 years',
    desc: 'Identify and engage potential clients across Tier 2/3 cities, build relationships, and close deals.',
    requirements: ['B2B sales experience', 'Tech industry understanding', 'Excellent communication', 'Regional travel willingness'],
  },
  {
    title: 'Content Writer / Marketer',
    department: 'Marketing',
    location: 'Indore / Remote',
    type: 'Full-time',
    experience: '1-3 years',
    desc: 'Create compelling content for our website, blog, social media, and marketing campaigns.',
    requirements: ['Strong English writing skills', 'SEO knowledge', 'Social media marketing', 'Tech content experience'],
  },
]

function JobCard({ job }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass rounded-2xl overflow-hidden hover:border-corex-accent/30 transition-all"
    >
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full p-6 lg:p-8 text-left flex flex-col lg:flex-row lg:items-center gap-4 cursor-pointer"
      >
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-corex-accent/10 text-corex-accent">
              {job.department}
            </span>
          </div>
          <h3 className="text-lg font-bold mb-2">{job.title}</h3>
          <div className="flex flex-wrap gap-4 text-sm text-corex-gray">
            <span className="flex items-center gap-1"><MapPin size={14} /> {job.location}</span>
            <span className="flex items-center gap-1"><Clock size={14} /> {job.type}</span>
            <span className="flex items-center gap-1"><Briefcase size={14} /> {job.experience}</span>
          </div>
        </div>
        <ChevronDown
          size={20}
          className={`text-corex-gray transition-transform duration-300 shrink-0 ${expanded ? 'rotate-180' : ''}`}
        />
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 lg:px-8 pb-6 lg:pb-8 pt-0">
              <div className="border-t border-white/5 pt-6">
                <p className="text-sm text-corex-gray leading-relaxed mb-4">{job.desc}</p>
                <h4 className="text-sm font-semibold mb-3">Requirements:</h4>
                <ul className="space-y-2 mb-6">
                  {job.requirements.map((r, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-corex-gray">
                      <div className="w-1.5 h-1.5 rounded-full bg-corex-accent shrink-0" />
                      {r}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-corex-accent to-corex-purple rounded-lg text-sm font-semibold hover:shadow-lg hover:shadow-corex-accent/25 transition-all hover:-translate-y-0.5"
                >
                  Apply Now <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function Careers() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-28 lg:pt-36 pb-20 relative overflow-hidden">
        <div className="absolute w-96 h-96 rounded-full blur-3xl opacity-10 bg-corex-accent top-20 -left-48" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-corex-accent/10 text-corex-accent border border-corex-accent/20 mb-4"
            >
              Careers
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight mb-6"
            >
              Build the Future{' '}
              <span className="gradient-text">With Us</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-corex-gray leading-relaxed"
            >
              Join a team that's passionate about making technology accessible to every business in India.
              We're growing fast and looking for talented people who share our vision.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Perks */}
      <section className="py-20 bg-gradient-to-b from-corex-dark to-corex-blue">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="Why Join Us"
            title="Perks & Benefits"
            description="We believe great work comes from happy people. Here's what we offer."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {perks.map((perk, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="glass rounded-2xl p-7 hover:border-corex-accent/30 transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-corex-accent/20 to-corex-purple/20 flex items-center justify-center mb-4">
                  <perk.icon size={20} className="text-corex-accent" />
                </div>
                <h3 className="text-base font-semibold mb-1">{perk.title}</h3>
                <p className="text-sm text-corex-gray">{perk.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Openings */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="Open Positions"
            title="Current Openings"
            description="Find your perfect role. We're hiring across engineering, design, sales, and marketing."
          />
          <div className="max-w-4xl mx-auto space-y-4">
            {openings.map((job, i) => (
              <JobCard key={i} job={job} />
            ))}
          </div>
        </div>
      </section>

      {/* General */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-10 lg:p-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Don't See Your Role?</h2>
            <p className="text-corex-gray max-w-xl mx-auto mb-8">
              We're always looking for exceptional talent. Send us your resume and we'll reach out when the right opportunity opens up.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-corex-accent to-corex-purple rounded-xl font-semibold hover:shadow-xl hover:shadow-corex-accent/25 transition-all hover:-translate-y-1"
            >
              Send Your Resume <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  )
}
