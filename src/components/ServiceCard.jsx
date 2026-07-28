import { useRef, useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Shield, Building2, HardHat, Wrench } from 'lucide-react'
import { usePointerFine } from '@/hooks'
import { cn } from '@/lib/utils'

const iconMap = {
  Shield,
  Building2,
  HardHat,
  Wrench,
}

export default function ServiceCard({ service, index = 0 }) {
  const cardRef = useRef(null)
  const isFinePointer = usePointerFine()
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)
  const Icon = iconMap[service.icon] || Shield

  const handleMouseMove = useCallback((e) => {
    if (!isFinePointer || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: y * -10, y: x * 10 })
  }, [isFinePointer])

  const handleMouseLeave = useCallback(() => {
    setTilt({ x: 0, y: 0 })
    setIsHovered(false)
  }, [])

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={isFinePointer ? {
        transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transformStyle: 'preserve-3d',
      } : {}}
      className="relative group"
    >
      {/* Conic gradient accent border */}
      <div
        className={cn(
          'absolute -inset-[1px] rounded-2xl transition-opacity duration-500',
          isFinePointer ? 'opacity-0 group-hover:opacity-100' : 'opacity-0'
        )}
        style={{
          background: `conic-gradient(from ${isHovered ? '180deg' : '0deg'}, #8B1A2E, #A83050, #E2E8F0, #8B1A2E)`,
        }}
      />

      <div className={cn(
        'relative rounded-2xl bg-white/80 backdrop-blur-md p-8 h-full transition-all duration-300',
        'border border-slate-200/60',
        'group-hover:bg-white group-hover:shadow-xl group-hover:border-transparent',
      )}>
        <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
          <Icon className="h-7 w-7 text-accent group-hover:text-white transition-colors duration-300" />
        </div>

        <h3 className="text-xl font-bold text-ink mb-3">{service.title}</h3>
        <p className="text-ink-light text-sm leading-relaxed mb-6">{service.description}</p>

        <ul className="space-y-2">
          {service.features.map((feature, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-ink-light">
              <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}
