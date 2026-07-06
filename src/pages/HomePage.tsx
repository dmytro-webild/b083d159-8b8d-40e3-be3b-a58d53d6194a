import { StyleProvider } from "@/components/ui/StyleProvider";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import HeroSplitKpi from "@/components/sections/hero/HeroSplitKpi";
import ProductRatingCards from "@/components/sections/product/ProductRatingCards";
import AboutText from "@/components/sections/about/AboutText";
import FeaturesMediaCards from "@/components/sections/features/FeaturesMediaCards";
import TestimonialMarqueeCards from "@/components/sections/testimonial/TestimonialMarqueeCards";
import ContactSplitEmail from "@/components/sections/contact/ContactSplitEmail";

export default function HomePage() {
  return (
<StyleProvider siteBackground="aurora" heroBackground="horizonGlow" buttonVariant="stagger">
        <SiteBackgroundSlot />

        

        <div id="hero" data-section="hero">
          <HeroSplitKpi
            textAnimation="slide-up"
            tag="Excellence Since 2005"
            title="Florida's Premier Dr. Glenn DuPont Practice"
            description="Experience world-class cosmetic and restorative dentistry with cutting-edge technology and personalized care."
            primaryButton={{ text: "View Our Services", href: "#services" }}
            secondaryButton={{ text: "Book Your Visit", href: "#contact" }}
            imageSrc="https://storage.googleapis.com/webild/default/templates/dentist/hero/hero1.avif"
            kpis={[
              { value: "5000+", label: "Satisfied Patients" },
              { value: "99.8%", label: "Satisfaction Rate" },
              { value: "15+", label: "Industry Awards" },
            ]}
          />
        </div>

        <div id="services" data-section="services">
          <ProductRatingCards
            textAnimation="slide-up"
            tag="Premium Dental Services"
            title="Our Signature Services"
            description="From cosmetic enhancement to restorative excellence, our comprehensive services transform smiles and improve oral health with precision and artistry."
            primaryButton={{ text: "Schedule Consultation", href: "#contact" }}
            products={[
              {
                brand: "Cosmetic",
                name: "Smile Design & Whitening",
                price: "From $500",
                rating: 5,
                reviewCount: "234",
                imageSrc: "https://storage.googleapis.com/webild/default/templates/dentist/services/service1.avif",
              },
              {
                brand: "Restorative",
                name: "Dental Implants & Crowns",
                price: "From $1,200",
                rating: 5,
                reviewCount: "312",
                imageSrc: "https://storage.googleapis.com/webild/default/templates/dentist/services/service2.avif",
              },
              {
                brand: "Advanced",
                name: "Orthodontics & Aligners",
                price: "From $800",
                rating: 5,
                reviewCount: "289",
                imageSrc: "https://storage.googleapis.com/webild/default/templates/dentist/services/service3.avif",
              },
            ]}
          />
        </div>

        <div id="about" data-section="about">
          <AboutText
            textAnimation="slide-up"
            title="For over two decades, we've been California's trusted destination for luxury dental care, combining advanced technology with artistic precision to create beautiful, healthy smiles that transform lives"
            primaryButton={{ text: "Meet Our Team", href: "#testimonials" }}
            secondaryButton={{ text: "Learn More", href: "#contact" }}
          />
        </div>

        <div id="features" data-section="features">
          <FeaturesMediaCards
            textAnimation="slide-up"
            tag="Premium Dental Excellence"
            title="Why Choose Our Luxury Practice"
            description="We combine artistic excellence with scientific precision, utilizing the latest technology and techniques to deliver transformative results that exceed expectations."
            items={[
              {
                title: "Digital Technology",
                description: "3D imaging, intraoral cameras, and computer-aided design for precise diagnostics and treatment planning.",
                imageSrc: "https://storage.googleapis.com/webild/default/templates/dentist/about/about1.avif",
              },
              {
                title: "Master Craftsmanship",
                description: "Award-winning dentists with decades of experience in cosmetic and restorative excellence.",
                imageSrc: "https://storage.googleapis.com/webild/default/templates/dentist/about/about2.avif",
              },
            ]}
          />
        </div>

        <div id="testimonials" data-section="testimonials">
          <TestimonialMarqueeCards
            textAnimation="slide-up"
            tag="Patient Reviews"
            title="What Our Patients Say"
            description="Discover why hundreds of California's discerning patients trust us for their dental care and smile transformations."
            testimonials={[
              {
                name: "Jennifer Martinez",
                role: "San Diego Patient",
                quote: "The most professional and caring dental experience I've ever had. The results exceeded my expectations and the attention to detail is extraordinary.",
                imageSrc: "https://storage.googleapis.com/webild/default/templates/luxury-travel-agency/testimonial/testimonial1.webp",
              },
              {
                name: "Robert Chen",
                role: "Business Executive",
                quote: "Finally found a dentist who understands aesthetics and function. My smile is now my confidence. Highly recommended to anyone serious about quality.",
                imageSrc: "https://storage.googleapis.com/webild/default/templates/luxury-travel-agency/testimonial/testimonial2.webp",
              },
              {
                name: "Sarah Williams",
                role: "Entertainment Industry",
                quote: "This is the place where art meets science. My smile transformation has been life-changing. The expertise here is unmatched.",
                imageSrc: "https://storage.googleapis.com/webild/default/templates/luxury-travel-agency/testimonial/testimonial3.webp",
              },
              {
                name: "Michael Torres",
                role: "Loyal Patient",
                quote: "I've been a patient for 8 years. The consistent excellence, warm staff, and cutting-edge treatments keep me coming back with confidence.",
                imageSrc: "https://storage.googleapis.com/webild/default/templates/skincare/image5.avif",
              },
              {
                name: "Amanda Rodriguez",
                role: "Social Media Influencer",
                quote: "When your smile matters for your career, you go to the best. This practice delivered a smile that's both beautiful and natural-looking.",
                imageSrc: "https://storage.googleapis.com/webild/default/templates/skincare/image6.avif",
              },
              {
                name: "David Kim",
                role: "Healthcare Professional",
                quote: "The clinical precision combined with artistic vision is remarkable. This team truly understands comprehensive dental care at the highest level.",
                imageSrc: "https://storage.googleapis.com/webild/default/templates/skincare/image7.avif",
              },
            ]}
          />
        </div>

        <div id="contact" data-section="contact" className="w-content-width mx-auto py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-accent font-medium tracking-wider uppercase text-sm mb-4 block">Get In Touch</span>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Dr. Glenn DuPont, DDS</h2>
              <p className="text-foreground/70 text-lg mb-8">
                Experience world-class cosmetic and restorative dentistry with cutting-edge technology and personalized care.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-lg">Location</h3>
                    <p className="text-foreground/70">390 4th St N<br/>St. Petersburg, FL 33701<br/>United States</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-lg">Phone</h3>
                    <p className="text-foreground/70">+1 727-282-1980</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-lg">Hours</h3>
                    <p className="text-foreground/70">Opens 8:00 AM</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent"><circle cx="16" cy="4" r="1"/><path d="m18 19 1-7-6 1"/><path d="m5 8 3-3 5.5 3-2.36 3.5"/><path d="M4.24 14.5a5 5 0 0 0 6.88 6"/><path d="M13.76 17.5a5 5 0 0 0-6.88-6"/></svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-lg">Accessibility & Amenities</h3>
                    <ul className="text-foreground/70 list-disc list-inside">
                      <li>Wheelchair-accessible car park</li>
                      <li>Wheelchair-accessible entrance</li>
                      <li>Wheelchair-accessible toilet</li>
                      <li>Restroom available</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative h-[600px] rounded-3xl overflow-hidden">
              <img 
                src="https://storage.googleapis.com/webild/default/templates/dentist/contact/contact.avif" 
                alt="Dental Office" 
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        
      </StyleProvider>
  );
}
