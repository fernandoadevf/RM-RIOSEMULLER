'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PropertyCard } from '@/components/property-card'
import { getFeaturedProperties } from '@/lib/data'

export function FeaturedCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const featuredProperties = getFeaturedProperties()
  
  // Duplicar para loop infinito
  const duplicatedProperties = [...featuredProperties, ...featuredProperties]

  useEffect(() => {
    const scrollContainer = scrollRef.current
    if (!scrollContainer) return

    let animationId: number
    let scrollPosition = 0
    const scrollSpeed = 0.5

    const scroll = () => {
      scrollPosition += scrollSpeed
      
      // Reset quando chegar na metade (início dos itens duplicados)
      if (scrollPosition >= scrollContainer.scrollWidth / 2) {
        scrollPosition = 0
      }
      
      scrollContainer.scrollLeft = scrollPosition
      animationId = requestAnimationFrame(scroll)
    }

    animationId = requestAnimationFrame(scroll)

    // Pausar no hover
    const handleMouseEnter = () => cancelAnimationFrame(animationId)
    const handleMouseLeave = () => {
      animationId = requestAnimationFrame(scroll)
    }

    scrollContainer.addEventListener('mouseenter', handleMouseEnter)
    scrollContainer.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      cancelAnimationFrame(animationId)
      scrollContainer.removeEventListener('mouseenter', handleMouseEnter)
      scrollContainer.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return (
    <section className="py-24 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="text-accent text-sm uppercase tracking-[0.2em] mb-4">
              Em Destaque
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground">
              Imóveis em Alta
            </h2>
          </div>
          
          <Link 
            href="/imoveis"
            className="inline-flex items-center gap-2 text-accent font-medium hover:gap-3 transition-all"
          >
            Ver Todos os Imóveis
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>

      {/* Carousel */}
      <div 
        ref={scrollRef}
        className="flex gap-6 overflow-x-hidden px-6 lg:px-8"
        style={{ scrollBehavior: 'auto' }}
      >
        {duplicatedProperties.map((property, index) => (
          <div key={`${property.id}-${index}`} className="flex-shrink-0">
            <PropertyCard property={property} variant="carousel" />
          </div>
        ))}
      </div>
    </section>
  )
}
