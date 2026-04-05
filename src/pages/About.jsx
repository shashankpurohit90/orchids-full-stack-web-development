import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Target, Eye, Heart, Rocket, Users, Award, ArrowRight } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import SectionHeading from '../components/SectionHeading'

const values = [
  { icon: Heart, title: 'Customer First', desc: 'Every decision we make starts with how it impacts our clients and their end-users.' },
  { icon: Rocket, title: 'Innovation', desc: 'We stay at the cutting edge so our clients always have access to the best solutions.' },
  { icon: Users, title: 'Collaboration', desc: 'We work as an extension of your team, not just another vendor.' },
  { icon: Award, title: 'Excellence', desc: 'We hold ourselves to the highest standards of quality in everything we deliver.' },
]

const timeline = [
  { year: '2024', title: 'Founded in Indore', desc: 'CoreX was born with a mission to democratize technology for Bharat.' },
  { year: '2024', title: 'First 10 Clients', desc: 'Delivered transformative solutions for local businesses across MP.' },
  { year: '2025', title: 'Expanded Services', desc: 'Added AI/ML, cloud consulting, and mobile app development.' },
  { year: '2025', title: 'Regional Growth', desc: 'Expanded reach to serve 15+ cities across central and western India.' },
]

const team = [
  { name: 'Founder & CEO', role: 'Visionary leader with a passion for democratizing technology.', initials: 'CEO' },
  { name: 'CTO', role: 'Tech architect driving innovation in scalable solutions.', initials: 'CTO' },
  { name: 'Head of Design', role: 'Crafting intuitive, beautiful experiences for every user.', initials: 'HOD' },
  { name: 'Head of Sales', role: 'Building relationships and understanding client needs.', initials: 'HOS' },
]

export default function About() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-28 lg:pt-36 pb-20 relative overflow-hidden">
        <div className="absolute w-96 h-96 rounded-full blur-3xl opacity-10 bg-corex-accent top-20 -right-48" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-corex-accent/10 text-corex-accent border border-corex-accent/20 mb-4"
            >
              About CoreX
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight mb-6"
            >
              We're on a mission to bring{' '}
              <span className="gradient-text">world-class tech</span> to every corner of India
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-corex-gray leading-relaxed"
            >
              CoreX was founded with a simple belief: businesses in Tier 2 and Tier 3 cities deserve the same quality of technology that metro businesses enjoy — at prices that make sense.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gradient-to-b from-corex-dark to-corex-blue">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass rounded-2xl p-8 lg:p-10"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-corex-accent to-corex-purple flex items-center justify-center mb-5">
                <Target size={24} />
              </div>
              <h3 className="text-2xl font-bold mb-3">Our Mission</h3>
              <p className="text-corex-gray leading-relaxed">
                To empower businesses in India's emerging cities with affordable, scalable, and innovative technology solutions that drive real growth and competitive advantage.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass rounded-2xl p-8 lg:p-10"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-corex-teal to-corex-accent flex items-center justify-center mb-5">
                <Eye size={24} />
              </div>
              <h3 className="text-2xl font-bold mb-3">Our Vision</h3>
              <p className="text-corex-gray leading-relaxed">
                To become India's most trusted technology partner for small and medium businesses, bridging the digital divide between metros and emerging cities.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="Our Values"
            title="What Drives Us"
            description="These core values guide every interaction, every line of code, and every business decision we make."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass rounded-2xl p-7 text-center hover:border-corex-accent/30 transition-all hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-corex-accent/20 to-corex-purple/20 flex items-center justify-center mx-auto mb-4">
                  <v.icon size={22} className="text-corex-accent" />
                </div>
                <h3 className="text-base font-semibold mb-2">{v.title}</h3>
                <p className="text-sm text-corex-gray leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 lg:py-28 bg-gradient-to-b from-corex-blue to-corex-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading tag="Our Journey" title="From Idea to Impact" />
          <div className="max-w-3xl mx-auto">
            {timeline.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex gap-6 mb-8 last:mb-0"
              >
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-corex-accent to-corex-purple flex items-center justify-center text-xs font-bold shrink-0">
                    {item.year.slice(2)}
                  </div>
                  {i < timeline.length - 1 && <div className="w-px flex-1 bg-white/10 mt-2" />}
                </div>
                <div className="pb-8">
                  <span className="text-xs text-corex-accent font-semibold">{item.year}</span>
                  <h3 className="text-lg font-semibold mt-1 mb-1">{item.title}</h3>
                  <p className="text-sm text-corex-gray">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="Our Team"
            title="The People Behind CoreX"
            description="A passionate team of engineers, designers, and business minds united by a common goal."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass rounded-2xl p-7 text-center hover:border-corex-accent/30 transition-all"
              >
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-corex-accent to-corex-purple flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  {member.initials}
                </div>
                <h3 className="text-base font-semibold mb-1">{member.name}</h3>
                <p className="text-sm text-corex-gray">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-10 lg:p-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Want to Join Our Journey?</h2>
            <p className="text-corex-gray max-w-xl mx-auto mb-8">
              Whether as a client, partner, or team member — we'd love to connect.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-corex-accent to-corex-purple rounded-xl font-semibold hover:shadow-xl hover:shadow-corex-accent/25 transition-all hover:-translate-y-1">
                Get in Touch <ArrowRight size={18} />
              </Link>
              <Link to="/careers" className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/10 rounded-xl font-semibold hover:bg-white/5 transition-all">
                View Open Positions
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  )
}
