import HeroImage from "@/components/HeroImage";
import GalleryMasonry from "@/components/GalleryMasonry";
import TeamGrid from "@/components/TeamGrid";
import TestimonialsGrid from "@/components/TestimonialsGrid";
import ContactForm from "@/components/ContactForm";
import LogoCloud from "@/components/LogoCloud";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="bg-black text-white">
      <section id="hero">
        <HeroImage
          imageUrl="/images/hero.jpg"
          headline="We Capture Light"
          subheadline="Fine art and commercial photography for brands, publications, and private collectors"
          primaryCta={{ label: "View Portfolio", href: "#portfolio" }}
          secondaryCta={{ label: "Get in Touch", href: "#contact" }}
          overlayOpacity="bg-black/40"
        />
      </section>

      <section id="portfolio" className="py-24 md:py-32">
        <div className="max-w-8xl mx-auto px-6">
          <GalleryMasonry
            headline="Selected Work"
            subheadline="A curated collection from our recent projects"
            images={[
              {
                url: "/images/portfolio/editorial-vogue-01.jpg",
                alt: "Vogue Italia Editorial - Desert Dreams",
                caption: "Desert Dreams — Vogue Italia",
              },
              {
                url: "/images/portfolio/commercial-aesop-01.jpg",
                alt: "Aesop Product Campaign",
                caption: "Botanical Essence — Aesop",
              },
              {
                url: "/images/portfolio/fineart-solitude-01.jpg",
                alt: "Fine Art Series - Solitude",
                caption: "Solitude I — Gallery Exhibition",
              },
              {
                url: "/images/portfolio/portrait-actor-01.jpg",
                alt: "Actor Portrait - Marcus Chen",
                caption: "Marcus Chen — Vanity Fair",
              },
              {
                url: "/images/portfolio/commercial-rolex-01.jpg",
                alt: "Rolex Campaign - Timeless",
                caption: "Timeless — Rolex",
              },
              {
                url: "/images/portfolio/editorial-elle-01.jpg",
                alt: "Elle Magazine Cover Story",
                caption: "New Horizons — Elle Magazine",
              },
              {
                url: "/images/portfolio/fineart-fragments-01.jpg",
                alt: "Fine Art - Fragments Series",
                caption: "Fragments III — Private Collection",
              },
              {
                url: "/images/portfolio/portrait-musician-01.jpg",
                alt: "Musician Portrait - Aria Wells",
                caption: "Aria Wells — Rolling Stone",
              },
            ]}
          />
        </div>
      </section>

      <section id="about" className="py-24 md:py-32 border-t border-white/10">
        <div className="max-w-8xl mx-auto px-6 grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/60">
              The Collective
            </p>
            <h2 className="text-2xl md:text-4xl font-light mt-4">
              Where vision meets craft
            </h2>
            <p className="text-white/70 mt-6">
              Founded in 2018, Lumen Collective is a photography studio based in
              Los Angeles and New York. We specialize in creating evocative
              imagery that transcends the ordinary—work that lives at the
              intersection of fine art and commercial purpose.
            </p>
            <p className="text-white/70 mt-4">
              Every photograph is a collaboration between light, subject, and
              intention. We approach each project with the belief that the most
              powerful images emerge from patience, precision, and a deep
              understanding of what makes a moment resonate.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-6 text-center">
              {[
                { value: "200+", label: "Projects Completed" },
                { value: "45", label: "Publications Featured" },
                { value: "6", label: "Years of Excellence" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl md:text-3xl font-light">{stat.value}</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-white/50 mt-2">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="border border-white/10">
            <img
              src="/images/about.jpg"
              alt="Lumen Collective studio interior"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 border-t border-white/10">
        <div className="max-w-8xl mx-auto px-6">
          <TeamGrid
            headline="The Collective"
            subheadline="A trio of photographic voices united by a shared aesthetic"
            members={[
              {
                name: "Elena Vasquez",
                title: "Founder & Lead Photographer",
                imageUrl: "/images/team/elena.jpg",
                bio: "Former Magnum Photos contributor with work in MoMA's permanent collection.",
              },
              {
                name: "James Okonkwo",
                title: "Commercial Director",
                imageUrl: "/images/team/james.jpg",
                bio: "15 years shooting campaigns for luxury brands worldwide.",
              },
              {
                name: "Mira Tanaka",
                title: "Portrait Specialist",
                imageUrl: "/images/team/mira.jpg",
                bio: "Known for intimate celebrity portraits in Vanity Fair and GQ.",
              },
            ]}
          />
        </div>
      </section>

      <section id="services" className="py-24 md:py-32 border-t border-white/10">
        <div className="max-w-8xl mx-auto px-6">
          <div className="flex items-end justify-between gap-8">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-white/60">
                What We Do
              </p>
              <h2 className="text-2xl md:text-4xl font-light mt-4">
                Tailored photography solutions for every vision
              </h2>
            </div>
            <Button className="px-8 py-4 font-light tracking-widest uppercase text-xs border border-white/20 hover:bg-white hover:text-black transition-all duration-500 bg-transparent text-white">
              Download Capabilities
            </Button>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              {
                title: "Editorial & Fashion",
                description:
                  "Magazine spreads, lookbooks, and fashion campaigns that tell compelling visual stories.",
                image: "/images/services/editorial.jpg",
                startingPrice: "From $8,500",
              },
              {
                title: "Commercial & Advertising",
                description:
                  "Product photography, brand campaigns, and advertising imagery crafted to elevate your brand.",
                image: "/images/services/commercial.jpg",
                startingPrice: "From $12,000",
              },
              {
                title: "Fine Art Commissions",
                description:
                  "Limited edition prints and commissioned works for collectors and galleries.",
                image: "/images/services/fineart.jpg",
                startingPrice: "From $15,000",
              },
              {
                title: "Portrait Sessions",
                description:
                  "Executive portraits, actor headshots, and personal branding photography.",
                image: "/images/services/portrait.jpg",
                startingPrice: "From $2,500",
              },
            ].map((service) => (
              <Card
                key={service.title}
                className="bg-card border-0 overflow-hidden group cursor-pointer"
              >
                <div className="relative">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-72 object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-light">{service.title}</h3>
                    <span className="text-xs uppercase tracking-[0.2em] text-white/60">
                      {service.startingPrice}
                    </span>
                  </div>
                  <p className="text-white/70 mt-4">{service.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="clients" className="py-24 md:py-32 border-t border-white/10">
        <div className="max-w-8xl mx-auto px-6">
          <LogoCloud
            headline="Trusted By"
            logos={[
              { name: "Vogue", imageUrl: "/images/clients/vogue.svg" },
              { name: "Rolex", imageUrl: "/images/clients/rolex.svg" },
              { name: "Aesop", imageUrl: "/images/clients/aesop.svg" },
              { name: "Apple", imageUrl: "/images/clients/apple.svg" },
              { name: "Vanity Fair", imageUrl: "/images/clients/vanityfair.svg" },
              { name: "Hermès", imageUrl: "/images/clients/hermes.svg" },
              { name: "The New York Times", imageUrl: "/images/clients/nyt.svg" },
              { name: "Dior", imageUrl: "/images/clients/dior.svg" },
            ]}
          />
        </div>
      </section>

      <section id="testimonials" className="py-24 md:py-32 border-t border-white/10">
        <div className="max-w-8xl mx-auto px-6">
          <TestimonialsGrid
            headline="Kind Words"
            testimonials={[
              {
                quote:
                  "Lumen Collective doesn't just take photographs—they create visual poetry. The campaign they shot for us exceeded every expectation.",
                name: "Catherine Moreau",
                title: "Creative Director, Hermès",
                avatarUrl: "/images/testimonials/catherine.jpg",
                rating: 5,
              },
              {
                quote:
                  "Working with Elena and her team was transformative. They delivered images that captured the soul of our collection.",
                name: "David Park",
                title: "Fashion Director, Vogue Korea",
                avatarUrl: "/images/testimonials/david.jpg",
                rating: 5,
              },
              {
                quote:
                  "The fine art commission now hangs in our headquarters. Every visitor asks about it.",
                name: "Sarah Mitchell",
                title: "CEO, Meridian Capital",
                avatarUrl: "/images/testimonials/sarah.jpg",
                rating: 5,
              },
            ]}
          />
        </div>
      </section>

      <section id="contact" className="py-24 md:py-32 border-t border-white/10">
        <div className="max-w-8xl mx-auto px-6">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
            <ContactForm
              headline="Let's Create Together"
              subheadline="Tell us about your project"
              contactInfo={[
                {
                  icon: "Mail",
                  label: "Email",
                  value: "hello@lumencollective.com",
                },
                {
                  icon: "Phone",
                  label: "Phone",
                  value: "+1 (323) 555-0147",
                },
                {
                  icon: "MapPin",
                  label: "Los Angeles",
                  value: "Arts District Studio, 1247 Industrial St, LA 90021",
                },
                {
                  icon: "MapPin",
                  label: "New York",
                  value: "Chelsea Studio, 548 W 22nd St, NY 10011",
                },
              ]}
            />
            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-light">Social</h3>
                <Separator className="my-4 bg-white/10" />
                <div className="space-y-3 text-white/70">
                  <p>Instagram: @lumencollective</p>
                  <p>Behance: lumencollective</p>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-light">Availability</h3>
                <Separator className="my-4 bg-white/10" />
                <p className="text-white/70">
                  Booking projects for Q3–Q4. International commissions welcome.
                </p>
              </div>
              <div className="border border-white/10 p-6">
                <p className="text-xs uppercase tracking-[0.3em] text-white/60">
                  Studio hours
                </p>
                <p className="mt-4 text-white/70">
                  Monday–Friday: 9am–6pm
                </p>
                <p className="text-white/70">Saturday: by appointment</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
