import { Suspense } from 'react'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { PropertiesGrid } from '@/components/properties-grid'
import { Spinner } from '@/components/ui/spinner'

export const metadata = {
  title: 'Imóveis | Élite Imóveis',
  description: 'Explore nossa coleção exclusiva de casas, apartamentos e terrenos de alto padrão.',
}

export default function PropertiesPage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-muted py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-4">
              Nosso Portfólio
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Descubra imóveis exclusivos cuidadosamente selecionados para atender 
              aos mais altos padrões de qualidade e sofisticação.
            </p>
          </div>
        </section>

        {/* Properties Grid */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <Suspense fallback={
              <div className="flex items-center justify-center py-20">
                <Spinner className="w-8 h-8 text-primary" />
              </div>
            }>
              <PropertiesGrid />
            </Suspense>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
