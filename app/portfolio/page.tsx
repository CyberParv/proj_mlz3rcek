import HeroImage from "@/components/HeroImage";
import GalleryMasonry from "@/components/GalleryMasonry";

export default function PortfolioPage() {
  return (
    <div className="bg-black text-white">
      <section>
        <HeroImage
          imageUrl="/images/hero.jpg"
          headline="Portfolio"
          subheadline="Six years of visual storytelling"
          primaryCta={{ label: "View Selected Work", href: "#full-portfolio" }}
          overlayOpacity="bg-black/60"
        />
      </section>

      <section id="full-portfolio" className="py-24 md:py-32">
        <div className="max-w-8xl mx-auto px-6">
          <GalleryMasonry
            headline="Full Portfolio"
            subheadline="Editorial, commercial, fine art, and portrait commissions"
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
              {
                url: "/images/studio/la-main.jpg",
                alt: "Los Angeles Main Studio",
                caption: "Los Angeles Main Studio",
              },
              {
                url: "/images/studio/la-cyclorama.jpg",
                alt: "Cyclorama Wall",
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
    </div>
  );
}
