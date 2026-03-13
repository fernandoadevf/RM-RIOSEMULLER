import Image from 'next/image'
import Link from 'next/link'
import { MapPin, BedDouble, Bath, Car, Maximize } from 'lucide-react'
import { Property, formatPrice, propertyTypeLabels } from '@/lib/data'

interface PropertyCardProps {
  property: Property
  variant?: 'default' | 'carousel'
}

export function PropertyCard({ property, variant = 'default' }: PropertyCardProps) {
  return (
    <Link 
      href={`/imoveis/${property.id}`}
      className={`group block bg-card rounded-sm overflow-hidden border border-border hover:border-primary/30 transition-all duration-300 ${
        variant === 'carousel' ? 'min-w-[320px] md:min-w-[380px]' : ''
      }`}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={property.images[0]}
          alt={property.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-sm uppercase tracking-wide">
            {propertyTypeLabels[property.type]}
          </span>
        </div>
        {property.featured && (
          <div className="absolute top-4 right-4">
            <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-medium rounded-sm">
              Destaque
            </span>
          </div>
        )}
      </div>
      
      <div className="p-5">
        <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
          <MapPin size={14} />
          <span className="truncate">{property.neighborhood}, {property.city}</span>
        </div>
        
        <h3 className="font-serif text-lg font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
          {property.title}
        </h3>
        
        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
          <div className="flex items-center gap-1.5">
            <Maximize size={14} />
            <span>{property.area}m²</span>
          </div>
          {property.bedrooms && (
            <div className="flex items-center gap-1.5">
              <BedDouble size={14} />
              <span>{property.bedrooms}</span>
            </div>
          )}
          {property.bathrooms && (
            <div className="flex items-center gap-1.5">
              <Bath size={14} />
              <span>{property.bathrooms}</span>
            </div>
          )}
          {property.parking && (
            <div className="flex items-center gap-1.5">
              <Car size={14} />
              <span>{property.parking}</span>
            </div>
          )}
        </div>
        
        <div className="pt-4 border-t border-border">
          <p className="font-serif text-xl font-semibold text-accent">
            {formatPrice(property.price)}
          </p>
        </div>
      </div>
    </Link>
  )
}
