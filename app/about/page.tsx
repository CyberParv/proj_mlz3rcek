import HeroImage from "@/components/HeroImage";
import TeamGrid from "@/components/TeamGrid";
import GalleryMasonry from "@/components/GalleryMasonry";
import CTABanner from "@/components/CTABanner";

export default function AboutPage() {
  return (
    <div className="bg-black text-white">
      <section>
        <HeroImage
          imageUrl="/images/hero.jpg"
          headline="Our Story"
          subheadline="A collective built on passion, precision, and purpose"
          primaryCta={{ label: "Meet the Team", href: "#team" }}
        />
      </section>

      <section className="py-24 md:py-32">
        <div className="max-w-4xl mx-auto px-6 space-y-8 text-white/75">
          <p>
            Lumen Collective was born from a simple belief: that photography, at
            its best, is both art and communication. Founded by Elena Vasquez
            after a decade of international editorial work, the studio has grown
            into a collaborative space where three distinct photographic voices
            unite under a shared aesthetic philosophy.
          </p>
          <p>
            Our name comes from the Latin word for light—the fundamental element
            of our craft. We chase it, shape it, and use it to reveal truths that
            might otherwise remain hidden. Whether we&apos;re shooting a luxury
            campaign or creating fine art for a gallery, our approach remains
            the same: patient, intentional, and deeply considered.
          </p>
        </div>
      </section>

      <section id="team" className="py-24 md:py-32 border-t border-white/10">
        <div className="max-w-8xl mx-auto px-6">
          <TeamGrid
            headline="The Team"
            subheadline="Three distinct voices, one unified vision"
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

      <section className="py-24 md:py-32 border-t border-white/10">
        <div className="max-w-8xl mx-auto px-6">
          <GalleryMasonry
            headline="Our Spaces"
            subheadline="Los Angeles and New York studios designed for light"
            images={[
              {
                url: "/images/studio/la-main.jpg",
                alt: "Los Angeles Main Studio",
                caption: "Los Angeles Main Studio — 4,000 sq ft",
              },
              {
                url: "/images/studio/la-cyclorama.jpg",
                alt: "LA Cyclorama Wall",
                caption: "LA Cyclorama Wall",
              },
              {
                url: "/images/studio/ny-studio.jpg",
                alt: "New York Chelsea Studio",
                caption: "New York Chelsea Studio",
              },
              {
                url: "/images/studio/equipment.jpg",
                alt: "Phase One & Hasselblad Digital",
                caption: "Phase One & Hasselblad Digital",
              },
            ]}
          />
        </div>
      </section>

      <section className="py-24 md:py-32 border-t border-white/10">
        <div className="max-w-5xl mx-auto px-6">
          <CTABanner
            headline="Ready to collaborate?"
            description="Tell us about your vision and we’ll craft a photographic experience tailored to it."
            ctaLabel="Start a Project"
            ctaHref="/contact"
            secondaryCtaLabel="View Portfolio"
            secondaryCtaHref="/portfolio"
          />
        </div>
      </section>
    </div>
  );
}
