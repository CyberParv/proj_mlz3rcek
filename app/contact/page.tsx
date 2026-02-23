import HeroImage from "@/components/HeroImage";
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <div className="bg-black text-white">
      <section>
        <HeroImage
          imageUrl="/images/hero.jpg"
          headline="Get in Touch"
          subheadline="We'd love to hear about your project"
          primaryCta={{ label: "Start an Inquiry", href: "#contact-form" }}
        />
      </section>

      <section id="contact-form" className="py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <ContactForm
            headline="Project Inquiry"
            subheadline="Share the essentials and we’ll respond within two business days."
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
        </div>
      </section>
    </div>
  );
}
