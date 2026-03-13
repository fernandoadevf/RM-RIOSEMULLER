'use client'

import { TrendingUp, Percent, Building2, Globe, Shield, Leaf } from 'lucide-react'
import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const reasons = [
  {
    icon: Percent,
    stat: '10%',
    title: 'Imposto de Renda',
    description: 'Um dos mais baixos da América Latina. Regime fiscal simplificado e favorável para investidores estrangeiros.',
  },
  {
    icon: TrendingUp,
    stat: '4.5%',
    title: 'Crescimento do PIB',
    description: 'Economia em expansão consistente, com previsões positivas para os próximos anos.',
  },
  {
    icon: Building2,
    stat: '15%',
    title: 'Valorização Anual',
    description: 'Imóveis em Encarnación têm apresentado valorização média superior a 15% ao ano.',
  },
  {
    icon: Globe,
    stat: '100%',
    title: 'Propriedade Estrangeira',
    description: 'Estrangeiros podem adquirir imóveis com os mesmos direitos de cidadãos paraguaios.',
  },
]

const benefits = [
  {
    icon: Shield,
    title: 'Estabilidade Econômica',
    description: 'Moeda estável (Guarani) e baixa inflação comparada aos países vizinhos. Economia dolarizada de fato.',
  },
  {
    icon: Leaf,
    title: 'Qualidade de Vida',
    description: 'Encarnación oferece infraestrutura moderna, praias de rio, e custo de vida acessível com alta qualidade.',
  },
]

// Porta fiel do CodePen: calcula o tamanho exato da imagem para caber na section
// incluindo margem vertical extra para o movimento de parallax.
function fitImage(img: HTMLImageElement, marginFactor: number) {
  const parent = img.parentNode as HTMLElement
  const sx = parent.offsetWidth / img.naturalWidth
  const sy = (parent.offsetHeight * (1 + Math.abs(marginFactor))) / img.naturalHeight
  const scale = Math.max(sx, sy)
  const w = Math.ceil(img.naturalWidth * scale)
  const h = Math.ceil(img.naturalHeight * scale)
  gsap.set(img, {
    width: w,
    height: h,
    top: Math.ceil((parent.offsetHeight - h) / 2),
    left: Math.ceil((parent.offsetWidth - w) / 2),
    position: 'absolute',
  })
}

export function WhyInvest() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    // Porta fiel do movimentFactor do CodePen (0.8 = 80% da altura da seção de folga)
    const movementFactor = 0.8

    // Seleciona todas as imagens de fundo usando o mesmo padrão do CodePen
    const backgrounds = gsap.utils.toArray<HTMLImageElement>('section.parallax-panel img.bg')

    backgrounds.forEach((img, i) => {
      function setup() {
        fitImage(img, movementFactor)

        const parent = img.parentNode as HTMLElement

        gsap.fromTo(
          img,
          {
            // Porta fiel: i===0 começa em y:0, demais começam na posição negativa
            y: () => (i ? -movementFactor * 0.5 * parent.offsetHeight : 0),
          },
          {
            y: () => movementFactor * 0.5 * parent.offsetHeight,
            ease: 'none',
            scrollTrigger: {
              trigger: parent,
              start: () => (i ? 'top bottom' : '-1px top'),
              end: 'bottom top',
              scrub: true,
              invalidateOnRefresh: true, // mantém responsivo ao redimensionar
            },
          }
        )
      }

      // React: imagem pode já estar em cache (complete). Trata ambos os casos.
      if (img.complete && img.naturalWidth > 0) {
        setup()
      } else {
        img.addEventListener('load', setup)
      }
    })

    const handleResize = () => backgrounds.forEach((img) => fitImage(img, movementFactor))
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  return (
    <div id="por-que-investir">

      {/* ── SECTION 1: Título ─────────────────────────────────────── */}
      {/*
        Estrutura idêntica ao CodePen:
        - section: position relative, overflow hidden, height 90vh
        - img.bg: position absolute, z-index -1 (GSAP controla top/left/w/h via fitImage)
        - overlay: z-index 0 (semi-transparente para legibilidade)
        - conteúdo: z-index 1
      */}
      <section
        className="parallax-panel relative flex items-center justify-center"
        style={{ height: '90vh', overflow: 'hidden' }}
      >
        <img
          className="bg"
          src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=2000&auto=format&fit=crop"
          alt="Prédios modernos"
          style={{ position: 'absolute', top: 0, left: 0, zIndex: -1 }}
        />
        {/* Overlay: deve ficar ABAIXO do z-index do conteúdo */}
        <div
          className="absolute inset-0"
          style={{ zIndex: 0, background: 'linear-gradient(to bottom, rgba(15,42,35,0.72), rgba(15,42,35,0.55))' }}
        />
        <div className="relative px-6 lg:px-8 text-center max-w-3xl mx-auto" style={{ zIndex: 1, color: '#F3EFE6' }}>
          <p style={{ color: '#C6A75E', fontSize: '0.8rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1rem', fontWeight: 600 }}>
            Oportunidade Única
          </p>
          <h2 className="font-serif" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 600, marginBottom: '1.5rem', lineHeight: 1.15, color: '#F3EFE6' }}>
            Por que Investir no Paraguai?
          </h2>
          <p style={{ color: 'rgba(243,239,230,0.88)', fontSize: '1.125rem', lineHeight: 1.7 }}>
            O Paraguai se destaca como um dos destinos mais atrativos para investimento
            imobiliário na América Latina. Conheça os principais motivos.
          </p>
        </div>
      </section>

      {/* ── SECTION 2: Stats ──────────────────────────────────────── */}
      <section
        className="parallax-panel relative flex items-center justify-center"
        style={{ minHeight: '90vh', overflow: 'hidden' }}
      >
        <img
          className="bg"
          src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2000&auto=format&fit=crop"
          alt="Interior luxuoso"
          style={{ position: 'absolute', top: 0, left: 0, zIndex: -1 }}
        />
        <div
          className="absolute inset-0"
          style={{ zIndex: 0, background: 'rgba(22,56,50,0.75)' }}
        />
        <div className="relative w-full max-w-7xl mx-auto px-6 lg:px-8 py-24" style={{ zIndex: 1 }}>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {reasons.map((reason) => (
              <div
                key={reason.title}
                style={{
                  background: 'rgba(15,42,35,0.45)',
                  backdropFilter: 'blur(12px)',
                  borderRadius: '2px',
                  padding: '1.5rem',
                  border: '1px solid rgba(243,239,230,0.12)',
                }}
              >
                <div style={{ width: 48, height: 48, background: 'rgba(198,167,94,0.18)', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                  <reason.icon size={24} style={{ color: '#C6A75E' }} />
                </div>
                <p className="font-serif" style={{ fontSize: '2.25rem', fontWeight: 600, color: '#C6A75E', marginBottom: '0.5rem' }}>{reason.stat}</p>
                <h3 style={{ fontWeight: 500, fontSize: '1.05rem', marginBottom: '0.5rem', color: '#F3EFE6' }}>{reason.title}</h3>
                <p style={{ color: 'rgba(243,239,230,0.72)', fontSize: '0.875rem', lineHeight: 1.6 }}>{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 3: Benefits ───────────────────────────────────── */}
      <section
        className="parallax-panel relative flex items-center justify-center"
        style={{ minHeight: '90vh', overflow: 'hidden' }}
      >
        <img
          className="bg"
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2000&auto=format&fit=crop"
          alt="Mansão luxuosa"
          style={{ position: 'absolute', top: 0, left: 0, zIndex: -1 }}
        />
        <div
          className="absolute inset-0"
          style={{ zIndex: 0, background: 'rgba(15,42,35,0.68)' }}
        />
        <div className="relative w-full max-w-5xl mx-auto px-6 lg:px-8 py-24" style={{ zIndex: 1 }}>
          <div className="grid md:grid-cols-2 gap-8">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                style={{
                  display: 'flex',
                  gap: '1.25rem',
                  padding: '2rem',
                  background: 'rgba(22,56,50,0.45)',
                  backdropFilter: 'blur(12px)',
                  borderRadius: '2px',
                  border: '1px solid rgba(243,239,230,0.12)',
                }}
              >
                <div style={{ width: 60, height: 60, background: 'rgba(198,167,94,0.18)', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <benefit.icon size={30} style={{ color: '#C6A75E' }} />
                </div>
                <div>
                  <h3 style={{ fontWeight: 500, fontSize: '1.15rem', marginBottom: '0.6rem', color: '#F3EFE6' }}>{benefit.title}</h3>
                  <p style={{ color: 'rgba(243,239,230,0.72)', lineHeight: 1.7 }}>{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 4: CTA ────────────────────────────────────────── */}
      <section
        className="parallax-panel relative flex items-center justify-center"
        style={{ minHeight: '55vh', overflow: 'hidden' }}
      >
        <img
          className="bg"
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop"
          alt="Centro corporativo"
          style={{ position: 'absolute', top: 0, left: 0, zIndex: -1 }}
        />
        <div
          className="absolute inset-0"
          style={{ zIndex: 0, background: 'rgba(22,56,50,0.78)' }}
        />
        <div className="relative w-full max-w-3xl mx-auto px-6 lg:px-8 py-24 text-center" style={{ zIndex: 1 }}>
          <h3 className="font-serif" style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)', fontWeight: 600, marginBottom: '1.25rem', color: '#F3EFE6', lineHeight: 1.2 }}>
            Pronto para diversificar seu patrimônio com segurança?
          </h3>
          <p style={{ color: 'rgba(243,239,230,0.85)', marginBottom: '2.5rem', fontSize: '1.125rem', lineHeight: 1.7 }}>
            Fale com nossos consultores especialistas e descubra as melhores oportunidades em Encarnación.
          </p>
          <a
            href="#contato"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1rem 2.5rem',
              background: '#C6A75E',
              color: '#0F2A23',
              fontWeight: 600,
              fontSize: '1.05rem',
              borderRadius: '2px',
              textDecoration: 'none',
              transition: 'background 0.2s, transform 0.2s',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = '#b8944a' }}
            onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = '#C6A75E' }}
          >
            Fale com um Consultor
          </a>
        </div>
      </section>

    </div>
  )
}
