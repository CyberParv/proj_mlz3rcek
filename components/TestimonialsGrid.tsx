import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

interface Testimonial {
  quote: string;
  name: string;
  title: string;
  avatarUrl?: string;
  rating?: number;
}

interface TestimonialsGridProps {
  headline: string;
  subheadline?: string;
  testimonials: Testimonial[];
}

export default function TestimonialsGrid({
  headline = 'Words from our clients',
  subheadline = 'We document meaningful moments with a calm, editorial approach.',
  testimonials = [
    {
      quote: 'The gallery felt like a magazine spread. Every photo captured the emotion of the day.',
      name: 'Ava Martinez',
      title: 'Wedding Client',
      rating: 5,
    },
    {
      quote: 'Our brand launch finally has visuals that match the quality of our work.',
      name: 'Jordan Lee',
      title: 'Founder, Northbound Coffee',
      rating: 5,
    },
    {
      quote: 'The portrait session was effortless and the results are stunning.',
      name: 'Samira Patel',
      title: 'Portrait Client',
      rating: 5,
    },
  ],
}: Partial<TestimonialsGridProps>) {
  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{headline}</h2>
          {subheadline && <p className="mt-4 text-lg text-muted-foreground">{subheadline}</p>}
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map(function(t, i) {
            var initials = t.name.split(' ').map(function(n) { return n[0]; }).join('');
            return (
              <Card key={i} className="border bg-background">
                <CardContent className="p-6">
                  {t.rating && (
                    <div className="mb-3 flex gap-1">
                      {Array.from({ length: t.rating }).map(function(_, j) {
                        return <span key={j} className="text-yellow-500">&#9733;</span>;
                      })}
                    </div>
                  )}
                  <p className="text-muted-foreground italic">&ldquo;{t.quote}&rdquo;</p>
                  <div className="mt-4 flex items-center gap-3">
                    <Avatar>
                      {t.avatarUrl ? <AvatarImage src={t.avatarUrl} alt={t.name} /> : null}
                      <AvatarFallback>{initials}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.title}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
