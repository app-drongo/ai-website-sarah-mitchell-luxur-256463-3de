'use client';

import { Calendar, TrendingUp, MapPin, Home, Award } from 'lucide-react';
import { Card } from '@/components/ui/card';

const DEFAULT_SOLD_PROPERTIES = {
  badge: 'Track Record',
  title: 'Recently Sold Properties',
  description:
    'See my proven success in helping clients achieve their real estate goals with exceptional results.',
  totalStats: {
    propertiesSold: 47,
    totalVolume: '$28.5M',
    averageDaysOnMarket: 12,
    aboveAskingPercentage: 87,
  },
  properties: [
    {
      address: '1247 Beverly Hills Dr',
      neighborhood: 'Beverly Hills',
      soldPrice: '$2,850,000',
      originalPrice: '$2,750,000',
      daysOnMarket: 8,
      aboveAsking: 4,
      bedrooms: 5,
      bathrooms: 4,
      sqft: '3,200',
      soldDate: 'Dec 2024',
      propertyType: 'Luxury Home',
      highlights: 'Stunning modern renovation with panoramic city views',
    },
    {
      address: '892 Sunset Blvd',
      neighborhood: 'West Hollywood',
      soldPrice: '$1,425,000',
      originalPrice: '$1,399,000',
      daysOnMarket: 5,
      aboveAsking: 2,
      bedrooms: 3,
      bathrooms: 3,
      sqft: '2,100',
      soldDate: 'Nov 2024',
      propertyType: 'Condo',
      highlights: 'Prime location with rooftop terrace and city views',
    },
    {
      address: '456 Ocean Ave',
      neighborhood: 'Santa Monica',
      soldPrice: '$3,200,000',
      originalPrice: '$3,100,000',
      daysOnMarket: 12,
      aboveAsking: 3,
      bedrooms: 4,
      bathrooms: 4,
      sqft: '2,800',
      soldDate: 'Nov 2024',
      propertyType: 'Beachfront',
      highlights: 'Rare beachfront property with direct ocean access',
    },
    {
      address: '789 Hollywood Hills Rd',
      neighborhood: 'Hollywood Hills',
      soldPrice: '$1,875,000',
      originalPrice: '$1,850,000',
      daysOnMarket: 15,
      aboveAsking: 1,
      bedrooms: 4,
      bathrooms: 3,
      sqft: '2,650',
      soldDate: 'Oct 2024',
      propertyType: 'Modern Home',
      highlights: 'Contemporary design with infinity pool and valley views',
    },
    {
      address: '321 Malibu Canyon Rd',
      neighborhood: 'Malibu',
      soldPrice: '$4,100,000',
      originalPrice: '$3,950,000',
      daysOnMarket: 18,
      aboveAsking: 4,
      bedrooms: 5,
      bathrooms: 5,
      sqft: '4,200',
      soldDate: 'Oct 2024',
      propertyType: 'Estate',
      highlights: 'Gated estate with guest house and equestrian facilities',
    },
    {
      address: '654 Venice Beach Walk',
      neighborhood: 'Venice',
      soldPrice: '$995,000',
      originalPrice: '$975,000',
      daysOnMarket: 9,
      aboveAsking: 2,
      bedrooms: 2,
      bathrooms: 2,
      sqft: '1,400',
      soldDate: 'Sep 2024',
      propertyType: 'Beach Condo',
      highlights: 'Steps from the beach with modern coastal finishes',
    },
  ],
} as const;

type SoldPropertiesProps = Partial<typeof DEFAULT_SOLD_PROPERTIES>;

export default function Casestudies(props: SoldPropertiesProps) {
  const config = { ...DEFAULT_SOLD_PROPERTIES, ...props };

  return (
    <section
      id="sold-properties"
      className="relative overflow-hidden bg-background py-20 sm:py-24 lg:py-32"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary">
            <Award className="size-4 fill-primary" />
            <span data-editable="badge">{config.badge}</span>
          </div>

          <h2
            className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
            data-editable="title"
          >
            {config.title}
          </h2>

          <p className="mt-4 text-lg text-muted-foreground" data-editable="description">
            {config.description}
          </p>
        </div>

        {/* Performance Stats */}
        <div className="mx-auto mt-12 grid max-w-4xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="text-center">
            <div
              className="text-3xl font-bold text-primary"
              data-editable="totalStats.propertiesSold"
            >
              {config.totalStats.propertiesSold}
            </div>
            <div className="text-sm text-muted-foreground">Properties Sold</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary" data-editable="totalStats.totalVolume">
              {config.totalStats.totalVolume}
            </div>
            <div className="text-sm text-muted-foreground">Total Volume</div>
          </div>
          <div className="text-center">
            <div
              className="text-3xl font-bold text-primary"
              data-editable="totalStats.averageDaysOnMarket"
            >
              {config.totalStats.averageDaysOnMarket}
            </div>
            <div className="text-sm text-muted-foreground">Avg Days on Market</div>
          </div>
          <div className="text-center">
            <div
              className="text-3xl font-bold text-primary"
              data-editable="totalStats.aboveAskingPercentage"
            >
              {config.totalStats.aboveAskingPercentage}%
            </div>
            <div className="text-sm text-muted-foreground">Sold Above Asking</div>
          </div>
        </div>

        {/* Sold Properties Grid */}
        <div className="mx-auto mt-16 grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {config.properties.map((property, idx) => (
            <Card key={idx} className="group overflow-hidden transition-all hover:shadow-lg">
              <div className="relative">
                {/* Sold Banner */}
                <div className="absolute left-4 top-4 z-10 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
                  SOLD
                </div>

                {/* Above Asking Badge */}
                {property.aboveAsking > 0 && (
                  <div className="absolute right-4 top-4 z-10 flex items-center gap-1 rounded-full bg-green-500 px-2 py-1 text-xs font-medium text-white">
                    <TrendingUp className="size-3" />
                    <span data-editable={`properties[${idx}].aboveAsking`}>
                      {property.aboveAsking}% above asking
                    </span>
                  </div>
                )}

                {/* Property Image Placeholder */}
                <div className="aspect-[4/3] bg-gradient-to-br from-muted to-muted/50">
                  <div className="flex h-full items-center justify-center">
                    <Home className="size-12 text-muted-foreground/50" />
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="mb-2 flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-bold" data-editable={`properties[${idx}].address`}>
                      {property.address}
                    </h3>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="size-3" />
                      <span data-editable={`properties[${idx}].neighborhood`}>
                        {property.neighborhood}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div
                      className="text-xl font-bold text-primary"
                      data-editable={`properties[${idx}].soldPrice`}
                    >
                      {property.soldPrice}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="size-3" />
                      <span data-editable={`properties[${idx}].soldDate`}>{property.soldDate}</span>
                    </div>
                  </div>
                </div>

                <p
                  className="mb-4 text-sm text-muted-foreground"
                  data-editable={`properties[${idx}].highlights`}
                >
                  {property.highlights}
                </p>

                <div className="grid grid-cols-3 gap-4 border-t pt-4 text-center">
                  <div>
                    <div className="font-semibold" data-editable={`properties[${idx}].bedrooms`}>
                      {property.bedrooms}
                    </div>
                    <div className="text-xs text-muted-foreground">Beds</div>
                  </div>
                  <div>
                    <div className="font-semibold" data-editable={`properties[${idx}].bathrooms`}>
                      {property.bathrooms}
                    </div>
                    <div className="text-xs text-muted-foreground">Baths</div>
                  </div>
                  <div>
                    <div className="font-semibold" data-editable={`properties[${idx}].sqft`}>
                      {property.sqft}
                    </div>
                    <div className="text-xs text-muted-foreground">Sq Ft</div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between text-xs">
                  <span
                    className="rounded-full bg-muted px-2 py-1 font-medium"
                    data-editable={`properties[${idx}].propertyType`}
                  >
                    {property.propertyType}
                  </span>
                  <span
                    className="text-muted-foreground"
                    data-editable={`properties[${idx}].daysOnMarket`}
                  >
                    {property.daysOnMarket} days on market
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mx-auto mt-12 max-w-2xl text-center">
          <p className="text-sm text-muted-foreground">
            Ready to sell your property? Let me help you achieve similar results.
          </p>
          <button className="mt-4 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
            Get Your Home's Value
          </button>
        </div>
      </div>
    </section>
  );
}
