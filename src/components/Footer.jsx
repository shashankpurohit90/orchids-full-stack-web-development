import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram } from 'lucide-react'

const footerLinks = {
  Company: [
    { name: 'About Us', path: '/about' },
    { name: 'Careers', path: '/careers' },
    { name: 'Our Work', path: '/case-studies' },
    { name: 'Contact', path: '/contact' },
  ],
  Services: [
    { name: 'Web Development', path: '/services' },
    { name: 'Mobile Apps', path: '/services' },
    { name: 'Cloud Solutions', path: '/services' },
    { name: 'AI & Automation', path: '/services' },
  ],
  Industries: [
    { name: 'Retail & E-Commerce', path: '/services' },
    { name: 'Healthcare', path: '/services' },
    { name: 'Education', path: '/services' },
    { name: 'Manufacturing', path: '/services' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-corex-blue border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-corex-accent to-corex-purple flex items-center justify-center font-bold text-lg">
                CX
              </div>
              <span className="text-xl font-bold">Core<span className="text-corex-accent">X</span></span>
            </Link>
            <p className="text-corex-gray text-sm leading-relaxed max-w-sm mb-6">
              Empowering Tier 2 & Tier 3 businesses across India with world-class, affordable technology solutions.
            </p>
            <div className="space-y-3 text-sm text-corex-gray">
              <a href="mailto:hello@corex.in" className="flex items-center gap-2 hover:text-corex-accent transition-colors">
                <Mail size={16} /> hello@corex.in
              </a>
              <a href="tel:+911234567890" className="flex items-center gap-2 hover:text-corex-accent transition-colors">
                <Phone size={16} /> +91 12345 67890
              </a>
              <div className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0" /> Indore, Madhya Pradesh, India
              </div>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link to={link.path} className="text-sm text-corex-gray hover:text-corex-accent transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-corex-gray">
            &copy; {new Date().getFullYear()} CoreX Technologies. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="p-2 rounded-lg text-corex-gray hover:text-corex-accent hover:bg-white/5 transition-all">
              <Linkedin size={18} />
            </a>
            <a href="#" className="p-2 rounded-lg text-corex-gray hover:text-corex-accent hover:bg-white/5 transition-all">
              <Twitter size={18} />
            </a>
            <a href="#" className="p-2 rounded-lg text-corex-gray hover:text-corex-accent hover:bg-white/5 transition-all">
              <Instagram size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
