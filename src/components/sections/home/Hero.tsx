'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowUpRight, ChevronRight, Star, Search, MapPin, Home, Award } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

type LayoutStyle = 'asymmetric' | 'centered';

const DEFAULT_HERO = {
  agentName: 'Sarah Mitchell',
  agentTitle: 'Licensed Real Estate Agent',
  brokerage: 'Luxury Homes Realty',
  location: 'Los Angeles, California',
  experience: '15',
  licenseNumber: 'DRE #01234567',
  tagline: 'Your Trusted Guide to Finding Home',
  headline: 'Find Your Dream Home in',
  headlineLocation: 'Los Angeles',
  subheadline:
    'Award-winning agent with 15+ years of experience helping families find their perfect home',
  searchPlaceholder: 'Search by neighborhood, city, or ZIP code',
  primaryCTA: 'Schedule a Consultation',
  secondaryCTA: 'View Featured Listings',
  primaryCTAHref: '/consultation',
  secondaryCTAHref: '/listings',
  statsValue1: '500+',
  statsLabel1: 'Homes Sold',
  statsValue2: '$200M+',
  statsLabel2: 'in Sales',
  statsValue3: '4.9★',
  statsLabel3: 'Rating',
  testimonialText:
    'Sarah made our home buying experience seamless and stress-free. Her expertise in the luxury market is unmatched, and she truly cares about her clients.',
  testimonialAuthor: 'Michael & Jennifer R.',
  testimonialRole: 'Beverly Hills Homebuyers',
  testimonialRating: 5,
  announcementText: 'New: Virtual home tours now available for all listings',
  announcementLink: '/virtual-tours',
  showAnnouncement: true,
  showTestimonial: true,
  showStats: true,
  showSearch: true,
  layoutStyle: 'asymmetric' as LayoutStyle,
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [hoveredStat, setHoveredStat] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <section id="hero" className="relative overflow-hidden bg-background">
      {/* Elegant gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-muted/10" />

      {/* Decorative elements */}
      <div className="absolute right-0 top-0 h-px w-1/3 bg-gradient-to-l from-transparent via-primary/20 to-transparent" />
      <div className="absolute left-0 bottom-0 h-px w-1/3 bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`min-h-[90vh] py-16 sm:py-20 lg:py-24 ${
            config.layoutStyle === 'centered' ? 'text-center' : ''
          }`}
        >
          {/* Announcement Bar */}
          {config.showAnnouncement && (
            <div
              className={`mb-8 ${config.layoutStyle === 'centered' ? 'flex justify-center' : ''}`}
            >
              <button
                onClick={() => navigate(config.announcementLink)}
                className="group inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm transition-all hover:border-primary/30 hover:bg-primary/10"
                data-editable-href="announcementLink"
                data-href={config.announcementLink}
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                <span data-editable="announcementText" className="text-foreground font-medium">
                  {config.announcementText}
                </span>
                <ChevronRight className="h-3 w-3 text-primary transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          )}

          <div
            className={`grid gap-12 ${
              config.layoutStyle === 'asymmetric' ? 'lg:grid-cols-[1fr,auto]' : ''
            }`}
          >
            <div className={`max-w-4xl ${config.layoutStyle === 'centered' ? 'mx-auto' : ''}`}>
              {/* Agent Info Badge */}
              <div
                className={`mb-6 inline-flex items-center gap-3 rounded-full border border-border/50 bg-card/50 backdrop-blur-sm px-4 py-2 ${
                  config.layoutStyle === 'centered' ? 'mx-auto' : ''
                }`}
              >
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                  <Home className="h-5 w-5 text-primary" />
                </div>
                <div className="text-left">
                  <div className="text-sm font-semibold text-foreground">
                    <span data-editable="agentName">{config.agentName}</span>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    <span data-editable="agentTitle">{config.agentTitle}</span> •{' '}
                    <span data-editable="licenseNumber">{config.licenseNumber}</span>
                  </div>
                </div>
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl font-light leading-tight tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
                <span data-editable="headline" className="text-foreground">
                  {config.headline}
                </span>{' '}
                <span data-editable="headlineLocation" className="relative font-medium">
                  <span className="relative z-10 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                    {config.headlineLocation}
                  </span>
                  <svg
                    className="absolute -bottom-2 left-0 w-full"
                    height="12"
                    viewBox="0 0 100 12"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M0 8 Q25 2 50 6 T100 8"
                      stroke="var(--primary)"
                      strokeWidth="1"
                      fill="none"
                      opacity="0.3"
                    />
                  </svg>
                </span>
              </h1>

              {/* Subheadline */}
              <p
                data-editable="subheadline"
                className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground"
              >
                {config.subheadline}
              </p>

              {/* Tagline */}
              <p data-editable="tagline" className="mt-4 text-base font-medium text-primary">
                {config.tagline}
              </p>

              {/* Search Bar */}
              {config.showSearch && (
                <form
                  onSubmit={handleSearch}
                  className="mt-8 max-w-lg"
                  data-form-id="691a5fd62825eac3afe6473f"
                >
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      type="text"
                      placeholder={config.searchPlaceholder}
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      className="h-14 pl-12 pr-32 text-base border-border/50 bg-card/50 backdrop-blur-sm"
                      data-editable="searchPlaceholder"
                    />
                    <Button
                      type="submit"
                      size="sm"
                      className="absolute right-2 top-1/2 -translate-y-1/2 px-6"
                    >
                      Search
                    </Button>
                  </div>
                </form>
              )}

              {/* CTA Buttons */}
              <div
                className={`mt-8 flex flex-col sm:flex-row gap-4 ${
                  config.layoutStyle === 'centered' ? 'justify-center' : ''
                }`}
              >
                <Button
                  size="lg"
                  className="group relative overflow-hidden px-8 py-4 text-base h-auto"
                  onClick={() => navigate(config.primaryCTAHref)}
                  data-editable-href="primaryCTAHref"
                  data-href={config.primaryCTAHref}
                >
                  <span className="relative z-10 flex items-center">
                    <span data-editable="primaryCTA">{config.primaryCTA}</span>
                    <ArrowUpRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="px-8 py-4 text-base h-auto border-border/50 bg-card/30 backdrop-blur-sm hover:bg-card/50"
                  onClick={() => navigate(config.secondaryCTAHref)}
                  data-editable-href="secondaryCTAHref"
                  data-href={config.secondaryCTAHref}
                >
                  <span data-editable="secondaryCTA">{config.secondaryCTA}</span>
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </div>

              {/* Stats Section */}
              {config.showStats && (
                <div
                  className={`mt-12 grid grid-cols-3 gap-6 border-t border-border/30 pt-8 ${
                    config.layoutStyle === 'centered' ? 'max-w-lg mx-auto' : 'max-w-md'
                  }`}
                >
                  <div
                    className="group cursor-default text-center"
                    onMouseEnter={() => setHoveredStat(1)}
                    onMouseLeave={() => setHoveredStat(null)}
                  >
                    <div
                      className={`text-2xl font-semibold transition-all ${
                        hoveredStat === 1 ? 'text-primary' : 'text-foreground'
                      }`}
                    >
                      <span data-editable="statsValue1">{config.statsValue1}</span>
                    </div>
                    <div className="mt-1 text-xs text-muted-foreground font-medium">
                      <span data-editable="statsLabel1">{config.statsLabel1}</span>
                    </div>
                  </div>
                  <div
                    className="group cursor-default text-center"
                    onMouseEnter={() => setHoveredStat(2)}
                    onMouseLeave={() => setHoveredStat(null)}
                  >
                    <div
                      className={`text-2xl font-semibold transition-all ${
                        hoveredStat === 2 ? 'text-primary' : 'text-foreground'
                      }`}
                    >
                      <span data-editable="statsValue2">{config.statsValue2}</span>
                    </div>
                    <div className="mt-1 text-xs text-muted-foreground font-medium">
                      <span data-editable="statsLabel2">{config.statsLabel2}</span>
                    </div>
                  </div>
                  <div
                    className="group cursor-default text-center"
                    onMouseEnter={() => setHoveredStat(3)}
                    onMouseLeave={() => setHoveredStat(null)}
                  >
                    <div
                      className={`text-2xl font-semibold transition-all ${
                        hoveredStat === 3 ? 'text-primary' : 'text-foreground'
                      }`}
                    >
                      <span data-editable="statsValue3">{config.statsValue3}</span>
                    </div>
                    <div className="mt-1 text-xs text-muted-foreground font-medium">
                      <span data-editable="statsLabel3">{config.statsLabel3}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Agent Details */}
              <div
                className={`mt-8 flex flex-wrap items-center gap-6 text-sm text-muted-foreground ${
                  config.layoutStyle === 'centered' ? 'justify-center' : ''
                }`}
              >
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span data-editable="location">{config.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-primary" />
                  <span data-editable="experience">{config.experience}</span> years experience
                </div>
                <div className="flex items-center gap-2">
                  <Home className="h-4 w-4 text-primary" />
                  <span data-editable="brokerage">{config.brokerage}</span>
                </div>
              </div>
            </div>

            {/* Testimonial Card - Only in asymmetric layout */}
            {config.showTestimonial && config.layoutStyle === 'asymmetric' && (
              <div className="relative lg:max-w-sm">
                <div className="sticky top-8">
                  <div className="relative rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm p-6 shadow-lg">
                    {/* Rating Stars */}
                    <div className="mb-4 flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < config.testimonialRating
                              ? 'fill-primary text-primary'
                              : 'text-muted'
                          }`}
                        />
                      ))}
                    </div>

                    {/* Testimonial Text */}
                    <blockquote className="relative">
                      <svg
                        className="absolute -left-2 -top-2 h-8 w-8 text-primary/10"
                        fill="currentColor"
                        viewBox="0 0 32 32"
                      >
                        <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
                      </svg>
                      <p
                        data-editable="testimonialText"
                        className="relative text-sm leading-relaxed text-muted-foreground"
                      >
                        "{config.testimonialText}"
                      </p>
                    </blockquote>

                    {/* Author */}
                    <div className="mt-4 flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                        <Home className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-foreground">
                          <span data-editable="testimonialAuthor">{config.testimonialAuthor}</span>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          <span data-editable="testimonialRole">{config.testimonialRole}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Decorative element */}
                  <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-primary/5 blur-2xl" />
                </div>
              </div>
            )}
          </div>

          {/* Testimonial for centered layout */}
          {config.showTestimonial && config.layoutStyle === 'centered' && (
            <div className="mt-16 flex justify-center">
              <div className="max-w-2xl rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm p-8 text-center shadow-lg">
                <div className="mb-4 flex justify-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < config.testimonialRating ? 'fill-primary text-primary' : 'text-muted'
                      }`}
                    />
                  ))}
                </div>
                <blockquote>
                  <p
                    data-editable="testimonialText"
                    className="text-lg leading-relaxed text-muted-foreground"
                  >
                    "{config.testimonialText}"
                  </p>
                </blockquote>
                <div className="mt-6">
                  <div className="font-medium text-foreground">
                    <span data-editable="testimonialAuthor">{config.testimonialAuthor}</span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <span data-editable="testimonialRole">{config.testimonialRole}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
