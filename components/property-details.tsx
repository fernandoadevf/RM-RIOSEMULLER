import { MapPin, BedDouble, Bath, Car, Maximize, Check } from 'lucide-react'
import { Property, formatPrice, propertyTypeLabels } from '@/lib/data'

interface PropertyDetailsProps {
  property: Property
}

export function PropertyDetails({ property }: PropertyDetailsProps) {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-3">
          <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-sm uppercase tracking-wide">
            {propertyTypeLabels[property.type]}
          </span>
          {property.featured && (
            <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-medium rounded-sm">
              Destaque
            </span>
          )}
        </div>
        
        <h1 className="font-serif text-2xl md:text-3xl lg:text-4xl font-semibold text-foreground mb-3">
          {property.title}
        </h1>
        
        <div className="flex items-center gap-2 text-muted-foreground">
          <MapPin size={18} />
          <span>{property.location}, {property.neighborhood}, {property.city} - {property.state}</span>
        </div>
      </div>

      {/* Quick Info */}
      <div className="flex flex-wrap gap-6 py-6 border-y border-border">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-muted rounded-sm flex items-center justify-center">
            <Maximize size={18} className="text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Área</p>
            <p className="font-medium text-foreground">{property.area}m²</p>
          </div>
        </div>
        
        {property.bedrooms && (
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-muted rounded-sm flex items-center justify-center">
              <BedDouble size={18} className="text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Quartos</p>
              <p className="font-medium text-foreground">{property.bedrooms}</p>
            </div>
          </div>
        )}
        
        {property.bathrooms && (
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-muted rounded-sm flex items-center justify-center">
              <Bath size={18} className="text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Banheiros</p>
              <p className="font-medium text-foreground">{property.bathrooms}</p>
            </div>
          </div>
        )}
        
        {property.parking && (
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-muted rounded-sm flex items-center justify-center">
              <Car size={18} className="text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Vagas</p>
              <p className="font-medium text-foreground">{property.parking}</p>
            </div>
          </div>
        )}
      </div>

      {/* Description */}
      <div>
        <h2 className="font-serif text-xl font-semibold text-foreground mb-4">
          Descrição
        </h2>
        <p className="text-muted-foreground leading-relaxed">
          {property.description}
        </p>
      </div>

      {/* Features */}
      <div>
        <h2 className="font-serif text-xl font-semibold text-foreground mb-4">
          Características
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {property.features.map((feature) => (
            <div key={feature} className="flex items-center gap-2">
              <div className="w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center">
                <Check size={12} className="text-primary" />
              </div>
              <span className="text-sm text-foreground">{feature}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Price (Mobile) */}
      <div className="lg:hidden p-6 bg-muted rounded-sm">
        <p className="text-sm text-muted-foreground mb-1">Valor</p>
        <p className="font-serif text-3xl font-semibold text-primary">
          {formatPrice(property.price)}
        </p>
      </div>
    </div>
  )
}
