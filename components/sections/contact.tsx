import { Phone, Mail, MapPin, Clock } from 'lucide-react'

export function Contact() {
  return (
    <section id="contato" className="py-24 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Info */}
          <div>
            <p className="text-accent text-sm uppercase tracking-[0.2em] mb-4">
              Contato
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-6 text-balance">
              Comece Seu Investimento Hoje
            </h2>
            <p className="text-primary-foreground/80 leading-relaxed mb-10">
              Entre em contato conosco para conhecer as melhores oportunidades de 
              investimento em Encarnación. Atendemos em português e espanhol, 
              garantindo que você tenha todo o suporte necessário.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-secondary rounded-sm flex items-center justify-center flex-shrink-0">
                  <Phone size={20} className="text-accent" />
                </div>
                <div>
                  <p className="font-medium mb-1">WhatsApp</p>
                  <a href="https://wa.me/595981123456" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                    +595 981 123 456
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-secondary rounded-sm flex items-center justify-center flex-shrink-0">
                  <Mail size={20} className="text-accent" />
                </div>
                <div>
                  <p className="font-medium mb-1">E-mail</p>
                  <a href="mailto:contato@rmconsultora.com.py" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                    contato@rmconsultora.com.py
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-secondary rounded-sm flex items-center justify-center flex-shrink-0">
                  <MapPin size={20} className="text-accent" />
                </div>
                <div>
                  <p className="font-medium mb-1">Localização</p>
                  <p className="text-primary-foreground/80">
                    Encarnación, Itapúa<br />
                    Paraguay
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-secondary rounded-sm flex items-center justify-center flex-shrink-0">
                  <Clock size={20} className="text-accent" />
                </div>
                <div>
                  <p className="font-medium mb-1">Horário de Atendimento</p>
                  <p className="text-primary-foreground/80">
                    Segunda a Sexta: 9h às 18h<br />
                    Sábado: 9h às 13h
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-background text-foreground p-8 md:p-10 rounded-sm">
            <h3 className="font-serif text-2xl font-semibold mb-6">
              Envie uma Mensagem
            </h3>
            
            <form className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Nome
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 bg-muted border border-border rounded-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                    placeholder="Seu nome"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium mb-2">
                    Telefone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    className="w-full px-4 py-3 bg-muted border border-border rounded-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                    placeholder="+595 981 000 000"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  E-mail
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 bg-muted border border-border rounded-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                  placeholder="seu@email.com"
                />
              </div>

              <div>
                <label htmlFor="interest" className="block text-sm font-medium mb-2">
                  Interesse
                </label>
                <select
                  id="interest"
                  className="w-full px-4 py-3 bg-muted border border-border rounded-sm text-foreground focus:outline-none focus:border-primary transition-colors"
                >
                  <option value="">Selecione uma opção</option>
                  <option value="casa">Casas</option>
                  <option value="apartamento">Apartamentos</option>
                  <option value="terreno">Terrenos para Investimento</option>
                  <option value="consultoria">Consultoria de Investimento</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Mensagem
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-3 bg-muted border border-border rounded-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                  placeholder="Como podemos ajudá-lo?"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-accent text-accent-foreground font-medium rounded-sm hover:bg-accent/90 transition-colors"
              >
                Enviar Mensagem
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
