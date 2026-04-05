import { motion } from 'framer-motion'

export default function SectionHeading({ tag, title, description, light = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
      className="text-center max-w-3xl mx-auto mb-12 lg:mb-16"
    >
      {tag && (
        <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-corex-accent/10 text-corex-accent border border-corex-accent/20 mb-4">
          {tag}
        </span>
      )}
      <h2 className={`text-3xl lg:text-4xl xl:text-5xl font-bold leading-tight mb-4 ${light ? 'text-corex-dark' : 'text-white'}`}>
        {title}
      </h2>
      {description && (
        <p className={`text-base lg:text-lg leading-relaxed ${light ? 'text-gray-600' : 'text-corex-gray'}`}>
          {description}
        </p>
      )}
    </motion.div>
  )
}
