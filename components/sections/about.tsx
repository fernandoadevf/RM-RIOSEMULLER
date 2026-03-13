'use client'

import { useState, useEffect, useRef } from 'react'
import { Play, Award, Users, Shield, TrendingUp, Star } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, MotionPathPlugin)
}

const values = [
  {
    icon: Award,
    title: 'Excelência',
    description: 'Compromisso com qualidade e transparência em cada negociação.',
  },
  {
    icon: Users,
    title: 'Atendimento',
    description: 'Suporte personalizado em português e espanhol para investidores.',
  },
  {
    icon: Shield,
    title: 'Segurança',
    description: 'Processos legais rigorosos para garantir seu investimento.',
  },
  {
    icon: TrendingUp,
    title: 'Rentabilidade',
    description: 'Selecionamos apenas as melhores oportunidades do mercado.',
  },
]

export function About() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)
  const [isMounted, setIsMounted] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const mainContainerRef = useRef<HTMLDivElement>(null)
  const boxRef = useRef<HTMLDivElement>(null)
  const initialMarkerRef = useRef<HTMLDivElement>(null)
  const finalMarkerRef = useRef<HTMLDivElement>(null)
  const markersRef = useRef<(HTMLDivElement | null)[]>([])
  const textBlocksRef = useRef<(HTMLDivElement | null)[]>([])
  
  // ID do vídeo do Vimeo - substitua pelo ID real
  const vimeoVideoId = '76979871'

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    if (!isMounted || !mainContainerRef.current || !boxRef.current || !initialMarkerRef.current || !finalMarkerRef.current) return

    const ctx = gsap.context(() => {
      const box = boxRef.current
      const initialMarker = initialMarkerRef.current
      const finalMarker = finalMarkerRef.current
      
      if (!box || !initialMarker || !finalMarker) return
      
      const boxStartRect = box.getBoundingClientRect()
      
      // Filtra markers válidos
      const validMarkers = markersRef.current.filter((m): m is HTMLDivElement => m !== null)
      
      if (validMarkers.length === 0) return
      
      // Calcula os pontos para a animação
      const points = validMarkers.map((container) => {
        const r = container.getBoundingClientRect()
        return {
          x: r.left + r.width / 2 - (boxStartRect.left + boxStartRect.width / 2),
          y: r.top + r.height / 2 - (boxStartRect.top + boxStartRect.height / 2)
        }
      })

      // Cria a timeline com ScrollTrigger
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: initialMarker,
          start: 'top center',
          endTrigger: finalMarker,
          end: 'top center',
          scrub: 1,
        }
      })

      tl.to(box, {
        duration: 1,
        ease: 'none',
        motionPath: {
          path: points,
          curviness: 1.5,
        }
      })

      // Animações de fade-in para os textos
      textBlocksRef.current.forEach((block) => {
        if (!block) return
        gsap.fromTo(
          block,
          { opacity: 0.3, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            scrollTrigger: {
              trigger: block,
              start: 'top 80%',
              end: 'top 50%',
              scrub: 1,
            }
          }
        )
      })
    }, mainContainerRef)

    return () => {
      ctx.revert()
    }
  }, [isMounted])

  return (
    <section ref={sectionRef} id="quem-somos" className="bg-background">
      {/* Spacer inicial */}
      <div className="h-[10vh]" />
      
      {/* Main container com posição relativa para a animação */}
      <div ref={mainContainerRef} className="relative" style={{ height: '250vh' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          
          {/* Ponto inicial - onde a box começa */}
          <div ref={initialMarkerRef} className="absolute" style={{ left: '15%', top: '3%' }}>
            <div 
              ref={boxRef}
              className="w-12 h-12 rounded-full bg-accent flex items-center justify-center shadow-lg z-20 relative"
            >
              <Star size={20} className="text-accent-foreground" />
            </div>
          </div>

          {/* Primeiro bloco de texto */}
          <div ref={(el) => { markersRef.current[0] = el }} className="absolute" style={{ left: '5%', top: '15%' }}>
            <div ref={(el) => { textBlocksRef.current[0] = el }} className="max-w-2xl">
              <p className="text-accent text-base uppercase tracking-[0.3em] mb-6">
                Nossa História
              </p>
              <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-semibold text-foreground mb-4 text-balance leading-tight">
                RM Consultora de Inversiones
              </h2>
            </div>
          </div>

          {/* Segundo bloco de texto */}
          <div ref={(el) => { markersRef.current[1] = el }} className="absolute" style={{ right: '5%', top: '30%' }}>
            <div ref={(el) => { textBlocksRef.current[1] = el }} className="max-w-2xl text-right">
              <p className="text-2xl md:text-3xl text-muted-foreground leading-relaxed">
                Nascemos em Encarnación com uma missão clara: conectar investidores 
                internacionais às melhores oportunidades imobiliárias do Paraguai.
              </p>
            </div>
          </div>

          {/* Terceiro bloco de texto */}
          <div ref={(el) => { markersRef.current[2] = el }} className="absolute" style={{ left: '10%', top: '45%' }}>
            <div ref={(el) => { textBlocksRef.current[2] = el }} className="max-w-2xl">
              <p className="text-2xl md:text-3xl text-muted-foreground leading-relaxed">
                Nossa experiência no mercado local nos permite identificar propriedades 
                com alto potencial de valorização, garantindo retornos sólidos para nossos clientes.
              </p>
            </div>
          </div>

          {/* Quarto bloco de texto */}
          <div ref={(el) => { markersRef.current[3] = el }} className="absolute" style={{ right: '8%', top: '60%' }}>
            <div ref={(el) => { textBlocksRef.current[3] = el }} className="max-w-2xl text-right">
              <p className="text-2xl md:text-3xl text-muted-foreground leading-relaxed">
                Entendemos que cada investidor tem objetivos únicos. Por isso, oferecemos 
                uma consultoria completa, desde a análise de mercado até o acompanhamento jurídico.
              </p>
            </div>
          </div>

          {/* Quinto bloco de texto */}
          <div ref={(el) => { markersRef.current[4] = el }} className="absolute" style={{ left: '15%', top: '75%' }}>
            <div ref={(el) => { textBlocksRef.current[4] = el }} className="max-w-2xl">
              <p className="text-2xl md:text-3xl text-muted-foreground leading-relaxed">
                Com a RM Consultora, você tem acesso privilegiado a terrenos, casas e 
                empreendimentos que representam o melhor de Encarnación e região.
              </p>
            </div>
          </div>

          {/* Sexto marker - ponto final */}
          <div ref={(el) => { markersRef.current[5] = el }} className="absolute" style={{ left: '50%', top: '88%', transform: 'translateX(-50%)' }}>
            <div ref={(el) => { textBlocksRef.current[5] = el }} className="text-center">
              <p className="text-4xl md:text-5xl font-serif font-semibold text-foreground">
                Sua jornada de investimento começa aqui.
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Spacer final para ScrollTrigger */}
      <div ref={finalMarkerRef} className="h-[5vh]" />

      {/* Seção de Vídeo e Valores */}
      <div className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Values */}
            <div>
              <p className="text-accent text-sm uppercase tracking-[0.2em] mb-4">
                Nossos Valores
              </p>
              <h3 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mb-8">
                Por que escolher a RM Consultora?
              </h3>
              <div className="grid grid-cols-2 gap-6">
                {values.map((value) => (
                  <div key={value.title} className="value-card group">
                    <div className="w-10 h-10 bg-secondary rounded-sm flex items-center justify-center mb-3 group-hover:bg-accent/20 transition-colors">
                      <value.icon size={20} className="text-accent" />
                    </div>
                    <h4 className="font-medium text-foreground mb-1">{value.title}</h4>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Video */}
            <div className="relative">
              <div className="aspect-video relative rounded-sm overflow-hidden bg-primary/5">
                {!isVideoPlaying ? (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/30 flex items-center justify-center">
                      <div className="text-center">
                        <button
                          onClick={() => setIsVideoPlaying(true)}
                          className="w-20 h-20 bg-accent rounded-full flex items-center justify-center hover:bg-accent/90 transition-colors group shadow-lg"
                          aria-label="Reproduzir vídeo"
                        >
                          <Play size={32} className="text-accent-foreground ml-1" />
                        </button>
                        <p className="mt-4 text-foreground font-medium">Conheça nossa história</p>
                      </div>
                    </div>
                  </>
                ) : (
                  <iframe
                    src={`https://player.vimeo.com/video/${vimeoVideoId}?autoplay=1&title=0&byline=0&portrait=0`}
                    className="absolute inset-0 w-full h-full"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                    title="Vídeo institucional RM Consultora"
                  />
                )}
              </div>
              <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-accent/10 rounded-sm -z-10" />
              <div className="absolute -top-6 -left-6 w-28 h-28 bg-muted rounded-sm -z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
