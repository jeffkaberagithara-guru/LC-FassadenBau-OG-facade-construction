import { useRef, useEffect, useState, useCallback } from 'react'
import { usePointerFine } from '@/hooks'
import { Link } from 'react-router-dom'

export default function BlueprintRevealCard({ project, index = 0 }) {
  const containerRef = useRef(null)
  const canvasRef = useRef(null)
  const imageRef = useRef(null)
  const structureRef = useRef(null)
  const rafRef = useRef(null)
  const mouseRef = useRef({ x: 0, y: 0, active: false })
  const isFinePointer = usePointerFine()
  const [imageLoaded, setImageLoaded] = useState(false)
  const [structureLoaded, setStructureLoaded] = useState(false)

  const structureImages = [
    'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1590486803822-1ec3c89e3794?w=800&h=600&fit=crop',
  ]

  const drawMask = useCallback((ctx, x, y, w, h) => {
    const radius = Math.min(w, h) * 0.35
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius)
    gradient.addColorStop(0, 'rgba(255,255,255,1)')
    gradient.addColorStop(0.6, 'rgba(255,255,255,0.9)')
    gradient.addColorStop(0.85, 'rgba(255,255,255,0.3)')
    gradient.addColorStop(1, 'rgba(255,255,255,0)')

    ctx.clearRect(0, 0, w, h)
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, w, h)
  }, [])

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return

    const ctx = canvas.getContext('2d')

    const handleMouseMove = (e) => {
      if (!isFinePointer) return
      const rect = container.getBoundingClientRect()
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      }
    }

    const handleMouseLeave = () => {
      mouseRef.current.active = false
    }

    const render = () => {
      const { width, height } = container.getBoundingClientRect()
      if (width === 0 || height === 0) {
        rafRef.current = requestAnimationFrame(render)
        return
      }

      canvas.width = width
      canvas.height = height

      if (structureRef.current && structureLoaded) {
        ctx.save()
        if (mouseRef.current.active && isFinePointer) {
          drawMask(ctx, mouseRef.current.x, mouseRef.current.y, width, height)
          ctx.globalCompositeOperation = 'source-in'
        } else {
          ctx.globalAlpha = 0
          ctx.fillRect(0, 0, width, height)
          ctx.globalAlpha = 1
          ctx.globalCompositeOperation = 'source-over'
        }
        ctx.drawImage(structureRef.current, 0, 0, width, height)
        ctx.restore()
      }

      rafRef.current = requestAnimationFrame(render)
    }

    container.addEventListener('mousemove', handleMouseMove)
    container.addEventListener('mouseleave', handleMouseLeave)
    rafRef.current = requestAnimationFrame(render)

    return () => {
      container.removeEventListener('mousemove', handleMouseMove)
      container.removeEventListener('mouseleave', handleMouseLeave)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [isFinePointer, structureLoaded, drawMask])

  const structImg = structureImages[index % structureImages.length]

  return (
    <Link to={`/projekte/${project.slug}`} className="group block">
      <div
        ref={containerRef}
        className="relative overflow-hidden rounded-2xl aspect-[4/3] bg-slate-100 cursor-crosshair"
      >
        {/* Main image */}
        <img
          ref={imageRef}
          src={project.image}
          alt={project.imageAlt}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
          onLoad={() => setImageLoaded(true)}
        />

        {/* Hidden structure image for canvas */}
        <img
          ref={structureRef}
          src={structImg}
          alt=""
          className="hidden"
          crossOrigin="anonymous"
          onLoad={() => setStructureLoaded(true)}
        />

        {/* Canvas overlay for spotlight mask */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none z-10"
        />

        {/* Blueprint grid lines on hover */}
        {isFinePointer && (
          <div className="absolute inset-0 z-5 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id={`grid-${project.id}`} width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(139,26,46,0.15)" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill={`url(#grid-${project.id})`} />
            </svg>
          </div>
        )}

        {/* X-Ray label */}
        {isFinePointer && (
          <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-accent/90 text-white text-xs font-semibold rounded-lg backdrop-blur-sm">
              <svg className="w-3 h-3" viewBox="0 0 16 16" fill="currentColor">
                <circle cx="8" cy="8" r="3" fill="none" stroke="currentColor" strokeWidth="1.5"/>
                <circle cx="8" cy="8" r="1"/>
                <line x1="8" y1="0" x2="8" y2="5" stroke="currentColor" strokeWidth="1"/>
                <line x1="8" y1="11" x2="8" y2="16" stroke="currentColor" strokeWidth="1"/>
                <line x1="0" y1="8" x2="5" y2="8" stroke="currentColor" strokeWidth="1"/>
                <line x1="11" y1="8" x2="16" y2="8" stroke="currentColor" strokeWidth="1"/>
              </svg>
              X-Ray
            </span>
          </div>
        )}

        {/* Category badge */}
        <div className="absolute top-4 left-4 z-20">
          <span className="inline-flex px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold text-accent rounded-lg shadow-sm">
            {project.category}
          </span>
        </div>

        {/* Bottom info overlay */}
        <div className="absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-6 pt-12">
          <h3 className="text-white font-bold text-lg lg:text-xl mb-1 group-hover:text-red-200 transition-colors">
            {project.title}
          </h3>
          <p className="text-white/70 text-sm">{project.location} · {project.year}</p>
        </div>

        {/* Tap-to-expand hint for touch devices */}
        {!isFinePointer && (
          <div className="absolute inset-0 z-15 flex items-center justify-center bg-black/20 opacity-0 group-active:opacity-100 transition-opacity">
            <span className="px-4 py-2 bg-white/90 rounded-lg text-sm font-semibold text-ink shadow-lg">
              Zum Projekt →
            </span>
          </div>
        )}
      </div>
    </Link>
  )
}
