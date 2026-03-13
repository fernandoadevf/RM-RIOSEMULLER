import { notFound } from 'next/navigation'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { PropertyGallery } from '@/components/property-gallery'
import { PropertyDetails } from '@/components/property-details'
import { PropertyContact } from '@/components/property-contact'
import { properties, getPropertyById } from '@/lib/data'
import type { Metadata } from 'next'

type Props = {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const property = getPropertyById(id)

  if (!property) {
    return { title: 'Imóvel não encontrado' }
  }

  return {
    title: `${property.title} | Élite Imóveis`,
    description: property.description,
  }
}

export function generateStaticParams() {
  return properties.map((property) => ({
    id: property.id,
  }))
}

export default async function PropertyPage({ params }: Props) {
  const { id } = await params
  const property = getPropertyById(id)

  if (!property) {
    notFound()
  }

  return (
    <>
      <Header />
      <main className="pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="py-6 text-sm">
            <ol className="flex items-center gap-2 text-muted-foreground">
              <li>
                <a href="/" className="hover:text-foreground transition-colors">Início</a>
              </li>
              <li>/</li>
              <li>
                <a href="/imoveis" className="hover:text-foreground transition-colors">Imóveis</a>
              </li>
              <li>/</li>
              <li className="text-foreground">{property.title}</li>
            </ol>
          </nav>

          {/* Gallery */}
          <PropertyGallery images={property.images} title={property.title} />

          {/* Content */}
          <div className="grid lg:grid-cols-3 gap-10 mt-10">
            {/* Details */}
            <div className="lg:col-span-2">
              <PropertyDetails property={property} />
            </div>

            {/* Contact Sidebar */}
            <div className="lg:col-span-1">
              <PropertyContact property={property} />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
