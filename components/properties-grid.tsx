'use client'

import { useState, useMemo } from 'react'
import { useSearchParams } from 'next/navigation'
import { PropertyCard } from '@/components/property-card'
import { properties, PropertyType, propertyTypeLabels } from '@/lib/data'
import { Grid, List, SlidersHorizontal } from 'lucide-react'

const filterOptions: { value: PropertyType | 'all'; label: string }[] = [
  { value: 'all', label: 'Todos' },
  { value: 'casa', label: 'Casas' },
  { value: 'apartamento', label: 'Apartamentos' },
  { value: 'terreno', label: 'Terrenos' },
]

const sortOptions = [
  { value: 'recent', label: 'Mais Recentes' },
  { value: 'price-asc', label: 'Menor Preço' },
  { value: 'price-desc', label: 'Maior Preço' },
  { value: 'area-desc', label: 'Maior Área' },
]

export function PropertiesGrid() {
  const searchParams = useSearchParams()
  const initialType = searchParams.get('tipo') as PropertyType | null
  
  const [activeFilter, setActiveFilter] = useState<PropertyType | 'all'>(initialType || 'all')
  const [sortBy, setSortBy] = useState('recent')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  const filteredAndSortedProperties = useMemo(() => {
    let filtered = activeFilter === 'all' 
      ? properties 
      : properties.filter(p => p.type === activeFilter)

    return filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.price - b.price
        case 'price-desc':
          return b.price - a.price
        case 'area-desc':
          return b.area - a.area
        case 'recent':
        default:
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      }
    })
  }, [activeFilter, sortBy])

  return (
    <div>
      {/* Filters Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-10 pb-6 border-b border-border">
        {/* Type Filters */}
        <div className="flex flex-wrap gap-2">
          {filterOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => setActiveFilter(option.value)}
              className={`px-5 py-2.5 text-sm font-medium rounded-sm transition-colors ${
                activeFilter === option.value
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>

        {/* Sort and View Controls */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={16} className="text-muted-foreground" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent text-sm text-foreground focus:outline-none cursor-pointer"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="hidden sm:flex items-center gap-1 border-l border-border pl-4">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-sm transition-colors ${
                viewMode === 'grid' ? 'bg-muted text-foreground' : 'text-muted-foreground hover:text-foreground'
              }`}
              aria-label="Visualização em grade"
            >
              <Grid size={18} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-sm transition-colors ${
                viewMode === 'list' ? 'bg-muted text-foreground' : 'text-muted-foreground hover:text-foreground'
              }`}
              aria-label="Visualização em lista"
            >
              <List size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <p className="text-sm text-muted-foreground mb-6">
        {filteredAndSortedProperties.length} {filteredAndSortedProperties.length === 1 ? 'imóvel encontrado' : 'imóveis encontrados'}
      </p>

      {/* Properties Grid */}
      {filteredAndSortedProperties.length > 0 ? (
        <div className={
          viewMode === 'grid'
            ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
            : 'flex flex-col gap-6'
        }>
          {filteredAndSortedProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-muted-foreground text-lg">
            Nenhum imóvel encontrado com os filtros selecionados.
          </p>
        </div>
      )}
    </div>
  )
}
