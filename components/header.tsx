'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex flex-col leading-tight">
            <span className="font-serif text-xl font-semibold tracking-tight text-foreground">RM</span>
            <span className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground">Consultora</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link 
              href="/" 
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Início
            </Link>
            <Link 
              href="/imoveis" 
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Imóveis
            </Link>
            <Link 
              href="/#quem-somos" 
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Quem Somos
            </Link>
            <Link 
              href="/#contato" 
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Contato
            </Link>
          </nav>

          <Link 
            href="/imoveis" 
            className="hidden md:inline-flex px-6 py-2.5 bg-accent text-accent-foreground text-sm font-medium rounded-sm hover:bg-accent/90 transition-colors"
          >
            Ver Portfólio
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-foreground"
            aria-label="Menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4">
              <Link 
                href="/" 
                onClick={() => setIsMenuOpen(false)}
                className="text-sm font-medium text-foreground py-2"
              >
                Início
              </Link>
              <Link 
                href="/imoveis" 
                onClick={() => setIsMenuOpen(false)}
                className="text-sm font-medium text-foreground py-2"
              >
                Imóveis
              </Link>
              <Link 
                href="/#quem-somos" 
                onClick={() => setIsMenuOpen(false)}
                className="text-sm font-medium text-foreground py-2"
              >
                Quem Somos
              </Link>
              <Link 
                href="/#contato" 
                onClick={() => setIsMenuOpen(false)}
                className="text-sm font-medium text-foreground py-2"
              >
                Contato
              </Link>
              <Link 
                href="/imoveis" 
                onClick={() => setIsMenuOpen(false)}
                className="inline-flex justify-center px-6 py-2.5 bg-accent text-accent-foreground text-sm font-medium rounded-sm"
              >
                Ver Portfólio
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
