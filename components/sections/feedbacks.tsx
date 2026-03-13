import Image from 'next/image'
import { Star, Quote } from 'lucide-react'
import { feedbacks } from '@/lib/data'

export function Feedbacks() {
  return (
    <section className="py-24 bg-muted">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-accent text-sm uppercase tracking-[0.2em] mb-4">
            Depoimentos
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4">
            O Que Nossos Clientes Dizem
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A satisfação dos nossos clientes é nossa maior conquista. 
            Confira alguns depoimentos de quem já realizou o sonho do imóvel ideal conosco.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {feedbacks.map((feedback) => (
            <div
              key={feedback.id}
              className="bg-card p-6 rounded-sm border border-border hover:border-primary/20 transition-colors"
            >
              <Quote size={32} className="text-primary/20 mb-4" />
              
              <p className="text-foreground mb-6 leading-relaxed">
                {`"${feedback.content}"`}
              </p>
              
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: feedback.rating }).map((_, i) => (
                  <Star key={i} size={14} className="fill-accent text-accent" />
                ))}
              </div>
              
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <div className="w-12 h-12 relative rounded-full overflow-hidden">
                  <Image
                    src={feedback.image}
                    alt={feedback.name}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
                <div>
                  <p className="font-medium text-foreground">{feedback.name}</p>
                  <p className="text-sm text-muted-foreground">{feedback.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
