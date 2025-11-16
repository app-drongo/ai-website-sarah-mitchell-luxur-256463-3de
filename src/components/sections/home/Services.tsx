'use client';

import { Sparkles, Zap, Shield, Rocket, Globe, HeadphonesIcon } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const DEFAULT_SERVICES = {
  badge: 'Professional Services',
  title: 'Comprehensive Real Estate Solutions',
  description:
    'From first-time buyers to luxury estates, I provide personalized service and expert guidance throughout your real estate journey.',
  services: [
    {
      icon: 'Shield',
      title: 'Buyer Representation',
      description:
        "Find your perfect home with expert guidance. I'll negotiate the best terms and ensure a smooth transaction from search to closing.",
    },
    {
      icon: 'Zap',
      title: 'Seller Representation',
      description:
        'Get top dollar for your property with strategic marketing and pricing. Professional photography and targeted exposure maximize your return.',
    },
    {
      icon: 'Globe',
      title: 'Market Analysis',
      description:
        "Know your home's true value with comprehensive market reports. Data-driven insights help you make informed buying and selling decisions.",
    },
    {
      icon: 'Rocket',
      title: 'Investment Properties',
      description:
        'Build your real estate portfolio with confidence. I identify high-potential properties and guide you through profitable investment strategies.',
    },
    {
      icon: 'HeadphonesIcon',
      title: 'First-Time Buyer Support',
      description:
        "Navigate your first purchase with expert guidance. From pre-approval to closing, I'll walk you through every step of the home buying process.",
    },
    {
      icon: 'Sparkles',
      title: 'Luxury Home Specialist',
      description:
        'Exclusive access to high-end properties and discerning clientele. Certified luxury marketing specialist with proven results in premium markets.',
    },
  ],
} as const;

type ServicesProps = Partial<typeof DEFAULT_SERVICES>;

const iconMap = {
  Sparkles,
  Zap,
  Shield,
  Rocket,
  Globe,
  HeadphonesIcon,
};

export default function Services(props: ServicesProps) {
  const config = { ...DEFAULT_SERVICES, ...props };

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-background py-20 sm:py-24 lg:py-32"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary">
            <Sparkles className="size-4" />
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

        <div className="mx-auto mt-16 grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {config.services.map((service, idx) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap];

            return (
              <Card key={idx} className="group relative transition-all hover:shadow-md">
                <CardHeader>
                  <div className="mb-4 inline-flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="size-6" />
                  </div>
                  <CardTitle className="text-xl" data-editable={`services[${idx}].title`}>
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription
                    className="text-base leading-relaxed"
                    data-editable={`services[${idx}].description`}
                  >
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
