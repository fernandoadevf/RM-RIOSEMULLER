'use client'

import { Phone, MessageCircle, Mail, Share2 } from 'lucide-react'
import { Property, formatPrice } from '@/lib/data'

interface PropertyContactProps {
  property: Property
}

export function PropertyContact({ property }: PropertyContactProps) {
  const whatsappMessage = encodeURIComponent(
    `Olá! Tenho interesse no imóvel: ${property.title} - ${property.neighborhood}, ${property.city}`
  )
  const whatsappNumber = property.phone.replace(/\D/g, '')

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: property.title,
          text: `Confira este imóvel: ${property.title}`,
          url: window.location.href,
        })
      } catch {
        // User cancelled or share failed
      }
    } else {
      navigator.clipboard.writeText(window.location.href)
      alert('Link copiado para a área de transferência!')
    }
  }

  return (
    <div className="sticky top-28">
      <div className="bg-card border border-border rounded-sm p-6 space-y-6">
        {/* Price */}
        <div>
          <p className="text-sm text-muted-foreground mb-1">Valor</p>
          <p className="font-serif text-3xl font-semibold text-primary">
            {formatPrice(property.price)}
          </p>
        </div>

        {/* Contact Buttons */}
        <div className="space-y-3">
          <a
            href={`https://wa.me/55${whatsappNumber}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-4 bg-[#25D366] text-white font-medium rounded-sm hover:bg-[#20BD5A] transition-colors"
          >
            <MessageCircle size={20} />
            Conversar no WhatsApp
          </a>

          <a
            href={`tel:${property.phone}`}
            className="flex items-center justify-center gap-2 w-full py-4 bg-primary text-primary-foreground font-medium rounded-sm hover:bg-primary/90 transition-colors"
          >
            <Phone size={20} />
            Ligar Agora
          </a>

          <a
            href={`mailto:contato@eliteimoveis.com?subject=Interesse: ${property.title}&body=Olá, tenho interesse no imóvel ${property.title} localizado em ${property.neighborhood}, ${property.city}.`}
            className="flex items-center justify-center gap-2 w-full py-4 border border-border text-foreground font-medium rounded-sm hover:bg-muted transition-colors"
          >
            <Mail size={20} />
            Enviar E-mail
          </a>
        </div>

        {/* Phone Display */}
        <div className="pt-4 border-t border-border">
          <p className="text-sm text-muted-foreground mb-1">Telefone para contato</p>
          <p className="font-medium text-foreground text-lg">{property.phone}</p>
        </div>

        {/* Share Button */}
        <button
          onClick={handleShare}
          className="flex items-center justify-center gap-2 w-full py-3 text-muted-foreground hover:text-foreground transition-colors"
        >
          <Share2 size={18} />
          Compartilhar Imóvel
        </button>
      </div>

      {/* Agent Info */}
      <div className="mt-6 bg-muted rounded-sm p-6">
        <p className="text-sm text-muted-foreground mb-3">Consultor responsável</p>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
            <span className="font-serif text-lg font-semibold text-primary">É</span>
          </div>
          <div>
            <p className="font-medium text-foreground">Élite Imóveis</p>
            <p className="text-sm text-muted-foreground">Atendimento Premium</p>
          </div>
        </div>
      </div>
    </div>
  )
}
