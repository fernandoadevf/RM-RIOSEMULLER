import Link from 'next/link'
import { Instagram, Facebook, Linkedin, Mail, Phone, MapPin } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div>
              <h3 className="font-serif text-2xl font-semibold">RM</h3>
              <p className="text-xs uppercase tracking-[0.15em] text-primary-foreground/60">Consultora de Inversiones</p>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Sua parceira em investimentos imobiliários no Paraguai. As melhores opções em Encarnación para diversificar seu patrimônio.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="text-primary-foreground/60 hover:text-accent transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-primary-foreground/60 hover:text-accent transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-primary-foreground/60 hover:text-accent transition-colors" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h4 className="font-medium text-sm uppercase tracking-wider">Navegação</h4>
            <nav className="flex flex-col gap-3">
              <Link href="/" className="text-primary-foreground/70 hover:text-accent text-sm transition-colors">
                Início
              </Link>
              <Link href="/imoveis" className="text-primary-foreground/70 hover:text-accent text-sm transition-colors">
                Imóveis
              </Link>
              <Link href="/imoveis?tipo=casa" className="text-primary-foreground/70 hover:text-accent text-sm transition-colors">
                Casas
              </Link>
              <Link href="/imoveis?tipo=apartamento" className="text-primary-foreground/70 hover:text-accent text-sm transition-colors">
                Apartamentos
              </Link>
              <Link href="/imoveis?tipo=terreno" className="text-primary-foreground/70 hover:text-accent text-sm transition-colors">
                Terrenos
              </Link>
            </nav>
          </div>

          {/* Contato */}
          <div className="space-y-4">
            <h4 className="font-medium text-sm uppercase tracking-wider">Contato</h4>
            <div className="flex flex-col gap-3">
              <a href="tel:+595981123456" className="flex items-center gap-2 text-primary-foreground/70 hover:text-accent text-sm transition-colors">
                <Phone size={16} />
                +595 981 123 456
              </a>
              <a href="mailto:contato@rmconsultora.com.py" className="flex items-center gap-2 text-primary-foreground/70 hover:text-accent text-sm transition-colors">
                <Mail size={16} />
                contato@rmconsultora.com.py
              </a>
              <div className="flex items-start gap-2 text-primary-foreground/70 text-sm">
                <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                Encarnación, Itapúa - Paraguay
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="font-medium text-sm uppercase tracking-wider">Newsletter</h4>
            <p className="text-primary-foreground/70 text-sm">
              Receba novidades e imóveis exclusivos em primeira mão.
            </p>
            <form className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="Seu e-mail"
                className="px-4 py-2.5 bg-secondary border border-secondary-foreground/20 rounded-sm text-sm text-secondary-foreground placeholder:text-secondary-foreground/50 focus:outline-none focus:border-accent"
              />
              <button
                type="submit"
                className="px-4 py-2.5 bg-accent text-accent-foreground text-sm font-medium rounded-sm hover:bg-accent/90 transition-colors"
              >
                Inscrever-se
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-primary-foreground/50 text-sm">
            &copy; {new Date().getFullYear()} RM Consultora de Inversiones. Todos os direitos reservados.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-primary-foreground/50 hover:text-accent text-sm transition-colors">
              Política de Privacidade
            </Link>
            <Link href="#" className="text-primary-foreground/50 hover:text-accent text-sm transition-colors">
              Termos de Uso
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
