'use client';

import { Star, Quote } from 'lucide-react';
import Image from 'next/image';

const DEFAULT_TESTIMONIALS = {
  badge: 'Client Reviews',
  title: 'Trusted by Happy Homeowners',
  description:
    "Don't just take my word for it. Here's what my clients have to say about their home buying and selling experience.",
  testimonials: [
    {
      name: 'Jennifer Martinez',
      role: 'First-Time Homebuyer',
      company: 'Beverly Hills',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
      rating: 5,
      quote:
        "Sarah made our first home purchase seamless and stress-free. Her knowledge of the LA market is incredible, and she found us our dream home in just 3 weeks. We couldn't be happier!",
    },
    {
      name: 'Robert Chen',
      role: 'Luxury Home Seller',
      company: 'Manhattan Beach',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
      rating: 5,
      quote:
        'Sarah sold our $2.8M home for 8% above asking price in just 12 days. Her marketing strategy and negotiation skills are unmatched. Truly a luxury home specialist.',
    },
    {
      name: 'Maria Rodriguez',
      role: 'Investment Property Buyer',
      company: 'Santa Monica',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
      rating: 5,
      quote:
        'Working with Sarah on my investment portfolio has been fantastic. She has an eye for properties with great potential and helped me secure 3 rental properties this year alone.',
    },
    {
      name: 'David Kim',
      role: 'Relocation Client',
      company: 'Westwood',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
      rating: 5,
      quote:
        'Moving from New York to LA was daunting, but Sarah made it effortless. She handled everything remotely and found us the perfect family home near great schools. Professional and caring.',
    },
    {
      name: 'Lisa Thompson',
      role: 'Luxury Condo Buyer',
      company: 'Century City',
      avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop',
      rating: 5,
      quote:
        "Sarah's attention to detail is remarkable. She negotiated $50K off our condo purchase and caught issues during inspection that saved us thousands. A true advocate for her clients.",
    },
    {
      name: 'Michael Wilson',
      role: 'Estate Sale',
      company: 'Bel Air',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop',
      rating: 5,
      quote:
        "Sarah handled the sale of my late father's estate with such compassion and professionalism. She got us top dollar and made a difficult time much easier for our family.",
    },
  ],
} as const;

type TestimonialsProps = Partial<typeof DEFAULT_TESTIMONIALS>;

export default function Testimonials(props: TestimonialsProps) {
  const config = { ...DEFAULT_TESTIMONIALS, ...props };

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-background py-20 sm:py-24 lg:py-32"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary">
            <Star className="size-4 fill-primary" />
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
          {config.testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="group relative rounded-2xl border bg-card p-6 shadow-sm transition-all hover:shadow-md"
            >
              <Quote className="absolute right-6 top-6 size-8 text-primary/10" />

              <div className="relative">
                <div className="mb-4 flex items-center gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="size-4 fill-primary text-primary" />
                  ))}
                </div>

                <blockquote
                  className="text-base leading-relaxed text-foreground"
                  data-editable={`testimonials[${idx}].quote`}
                >
                  &quot;{testimonial.quote}&quot;
                </blockquote>

                <div className="mt-6 flex items-center gap-3">
                  <div className="relative size-12 overflow-hidden rounded-full border-2 border-primary/10">
                    <Image
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                      data-editable-src={`testimonials[${idx}].avatar`}
                    />
                  </div>
                  <div>
                    <p
                      className="font-semibold text-foreground"
                      data-editable={`testimonials[${idx}].name`}
                    >
                      {testimonial.name}
                    </p>
                    <p
                      className="text-sm text-muted-foreground"
                      data-editable={`testimonials[${idx}].role`}
                    >
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
