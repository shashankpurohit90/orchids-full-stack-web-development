import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, Linkedin, Twitter, Instagram } from 'lucide-react'
import PageTransition from '../components/PageTransition'

const contactInfo = [
  { icon: Mail, label: 'Email Us', value: 'hello@corex.in', href: 'mailto:hello@corex.in' },
  { icon: Phone, label: 'Call Us', value: '+91 12345 67890', href: 'tel:+911234567890' },
  { icon: MapPin, label: 'Visit Us', value: 'Indore, Madhya Pradesh, India', href: null },
  { icon: Clock, label: 'Working Hours', value: 'Mon - Sat, 9AM - 7PM IST', href: null },
]

const inquiryTypes = [
  'General Inquiry',
  'Request a Quote',
  'Partnership Opportunity',
  'Career / Job Application',
  'Technical Support',
]

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', company: '', type: '', message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
    setFormData({ name: '', email: '', phone: '', company: '', type: '', message: '' })
  }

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
              Contact Us
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight mb-6"
            >
              Let's Build Something{' '}
              <span className="gradient-text">Amazing Together</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-corex-gray leading-relaxed"
            >
              Have a project in mind? Need a technology partner? We'd love to hear from you.
              Reach out and let's start a conversation.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Left - Info */}
            <div className="lg:col-span-2 space-y-6">
              {contactInfo.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="glass rounded-xl p-5 flex items-start gap-4 hover:border-corex-accent/30 transition-all"
                >
                  <div className="w-10 h-10 shrink-0 rounded-lg bg-gradient-to-br from-corex-accent/20 to-corex-purple/20 flex items-center justify-center">
                    <item.icon size={18} className="text-corex-accent" />
                  </div>
                  <div>
                    <div className="text-xs text-corex-gray uppercase tracking-wider mb-1">{item.label}</div>
                    {item.href ? (
                      <a href={item.href} className="text-sm font-medium hover:text-corex-accent transition-colors">{item.value}</a>
                    ) : (
                      <div className="text-sm font-medium">{item.value}</div>
                    )}
                  </div>
                </motion.div>
              ))}

              {/* Social */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.4 }}
                className="glass rounded-xl p-5"
              >
                <div className="text-xs text-corex-gray uppercase tracking-wider mb-3">Follow Us</div>
                <div className="flex gap-3">
                  <a href="#" className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-corex-gray hover:text-corex-accent hover:bg-white/10 transition-all">
                    <Linkedin size={18} />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-corex-gray hover:text-corex-accent hover:bg-white/10 transition-all">
                    <Twitter size={18} />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-corex-gray hover:text-corex-accent hover:bg-white/10 transition-all">
                    <Instagram size={18} />
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Right - Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-3"
            >
              <div className="glass rounded-2xl p-8 lg:p-10">
                <h2 className="text-2xl font-bold mb-2">Send Us a Message</h2>
                <p className="text-sm text-corex-gray mb-8">Fill out the form and we'll get back to you within 24 hours.</p>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <CheckCircle size={48} className="text-corex-teal mx-auto mb-4" />
                    <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
                    <p className="text-corex-gray">We'll get back to you within 24 hours.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-medium text-corex-gray uppercase tracking-wider mb-2">Full Name *</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder-corex-gray/50 focus:outline-none focus:border-corex-accent/50 focus:ring-1 focus:ring-corex-accent/50 transition-colors"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-corex-gray uppercase tracking-wider mb-2">Email *</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder-corex-gray/50 focus:outline-none focus:border-corex-accent/50 focus:ring-1 focus:ring-corex-accent/50 transition-colors"
                          placeholder="you@company.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-medium text-corex-gray uppercase tracking-wider mb-2">Phone</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder-corex-gray/50 focus:outline-none focus:border-corex-accent/50 focus:ring-1 focus:ring-corex-accent/50 transition-colors"
                          placeholder="+91 XXXXX XXXXX"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-corex-gray uppercase tracking-wider mb-2">Company</label>
                        <input
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder-corex-gray/50 focus:outline-none focus:border-corex-accent/50 focus:ring-1 focus:ring-corex-accent/50 transition-colors"
                          placeholder="Your company"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-corex-gray uppercase tracking-wider mb-2">Inquiry Type *</label>
                      <select
                        name="type"
                        value={formData.type}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-sm text-white focus:outline-none focus:border-corex-accent/50 focus:ring-1 focus:ring-corex-accent/50 transition-colors appearance-none cursor-pointer"
                      >
                        <option value="" className="bg-corex-blue">Select type...</option>
                        {inquiryTypes.map((type) => (
                          <option key={type} value={type} className="bg-corex-blue">{type}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-corex-gray uppercase tracking-wider mb-2">Message *</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder-corex-gray/50 focus:outline-none focus:border-corex-accent/50 focus:ring-1 focus:ring-corex-accent/50 transition-colors resize-none"
                        placeholder="Tell us about your project or inquiry..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-corex-accent to-corex-purple rounded-xl font-semibold hover:shadow-xl hover:shadow-corex-accent/25 transition-all hover:-translate-y-0.5 cursor-pointer"
                    >
                      Send Message <Send size={18} />
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl overflow-hidden"
          >
            <div className="relative h-64 lg:h-80 bg-gradient-to-br from-corex-blue to-corex-dark flex items-center justify-center">
              <div className="text-center">
                <MapPin size={40} className="text-corex-accent mx-auto mb-3" />
                <h3 className="text-lg font-bold mb-1">CoreX Technologies</h3>
                <p className="text-sm text-corex-gray">Indore, Madhya Pradesh, India</p>
                <p className="text-xs text-corex-gray mt-1">Serving 15+ cities across India</p>
              </div>
              {/* Decorative dots */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-1/4 left-1/4 w-2 h-2 rounded-full bg-corex-accent animate-ping" />
                <div className="absolute top-1/3 right-1/3 w-2 h-2 rounded-full bg-corex-purple animate-ping" style={{ animationDelay: '0.5s' }} />
                <div className="absolute bottom-1/3 left-1/3 w-2 h-2 rounded-full bg-corex-teal animate-ping" style={{ animationDelay: '1s' }} />
                <div className="absolute top-1/2 right-1/4 w-2 h-2 rounded-full bg-corex-accent animate-ping" style={{ animationDelay: '1.5s' }} />
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  )
}
