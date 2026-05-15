"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroLogo from '@/components/sections/hero/HeroLogo';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import TextAbout from '@/components/sections/about/TextAbout';
import { Award, Flame, Utensils } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="small"
        sizing="mediumLargeSizeMediumTitles"
        background="fluid"
        cardStyle="glass-elevated"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="layered"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Reserve",
          id: "reservations",
        },
        {
          name: "Contact",
          id: "location",
        },
      ]}
      brandName="Syrisches Haus"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogo
      logoText="Authentic Syrian Taste, Reinvented"
      description="Experience the heritage of Damascus through meticulously prepared grilled meats, signature shawarma, and traditional mezze in a refined setting."
      buttons={[
        {
          text: "View Menu",
          href: "#menu",
        },
        {
          text: "Reserve Table",
          href: "#reservations",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/catering-tablecloth-plate-drink-background_1203-5091.jpg"
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={false}
      title="A Legacy of Culinary Art"
      buttons={[
        {
          text: "Our Story",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureHoverPattern
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "Shawarma",
          description: "Authentic marinated chicken, slow-roasted to golden perfection.",
          icon: Flame,
        },
        {
          title: "Mixed Grill",
          description: "Succulent lamb, beef, and chicken charcoal-grilled for unmatched depth.",
          icon: Utensils,
        },
        {
          title: "Traditional Mezze",
          description: "A refined selection of hummus, tabbouleh, and handmade appetizers.",
          icon: Award,
        },
      ]}
      title="Our Signature Specialties"
      description="Indulge in authentic recipes passed through generations, brought to Mannheim with premium quality."
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="split-description"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          name: "Classic Shawarma Plate",
          price: "14,50 €",
          variant: "Meat",
          imageSrc: "http://img.b2bpic.net/free-photo/beef-wrap-flatbread-served-with-fries-ketchup-mayonnaise_140725-2477.jpg",
        },
        {
          id: "2",
          name: "Vegetarian Falafel Platter",
          price: "12,90 €",
          variant: "Veg",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-falafel-pita-bread-arrangement_23-2148814500.jpg",
        },
        {
          id: "3",
          name: "Mixed Grill Feast",
          price: "18,90 €",
          variant: "Grill",
          imageSrc: "http://img.b2bpic.net/free-photo/sac-ichi-with-grilled-foods_114579-2451.jpg",
        },
        {
          id: "4",
          name: "Handmade Syrian Hummus",
          price: "6,50 €",
          variant: "Appetizer",
          imageSrc: "http://img.b2bpic.net/free-photo/hummus-plate-still-life-flat-lay_23-2149595654.jpg",
        },
        {
          id: "5",
          name: "Grilled Meat Sandwiches",
          price: "9,90 €",
          variant: "Sandwich",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-fresh-salad-with-cabbage-tomatoes-white-cheese-pomegranate-seeds-plate_140725-10248.jpg",
        },
        {
          id: "6",
          name: "Syrian Pastry Selection",
          price: "5,50 €",
          variant: "Dessert",
          imageSrc: "http://img.b2bpic.net/free-photo/traditional-azerbaijan-sweets-shakarbura-bakhlava-qogal-mutaki-cookies-azerbaijan-holiday-novruz_114579-7444.jpg",
        },
      ]}
      title="The Menu"
      description="Discover our signature dishes, meticulously prepared to represent the soul of Syrian cuisine."
    />
  </div>

  <div id="gallery" data-section="gallery">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "g1",
          value: "100%",
          title: "Freshness",
          description: "Hand-selected authentic spices.",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-table-served-with-pilaf-with-dried-fruits-served-stewed-meat-with-herbs-bowls_140725-12864.jpg",
        },
        {
          id: "g2",
          value: "100%",
          title: "Heritage",
          description: "Traditional recipes rediscovered.",
          imageSrc: "http://img.b2bpic.net/free-photo/up-shot-many-lights-with-dim-light-hanging-from-ceiling-wires_181624-1948.jpg",
        },
        {
          id: "g3",
          value: "100%",
          title: "Ambiance",
          description: "Atmospheric Syrian design.",
          imageSrc: "http://img.b2bpic.net/free-photo/ramadan-concept-with-tea-spices_23-2147791863.jpg",
        },
      ]}
      title="A Cinematic Atmosphere"
      description="Where tradition meets luxury."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah M.",
          role: "Foodie",
          company: "Mannheim",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/woman-stylish-denim-jacket-coffee-shop_273609-4460.jpg",
        },
        {
          id: "2",
          name: "Ahmed K.",
          role: "Regular",
          company: "Local Guest",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-young-friends-restaurant_23-2148395397.jpg",
        },
        {
          id: "3",
          name: "Emily R.",
          role: "Traveler",
          company: "Culinary Blogger",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/crazy-chef-happy-expression_1194-1458.jpg",
        },
        {
          id: "4",
          name: "David L.",
          role: "Guest",
          company: "Reviewer",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/positive-young-women-smiling-dinner-party_23-2148454161.jpg",
        },
        {
          id: "5",
          name: "Jana W.",
          role: "Guest",
          company: "Local",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/fashionable-male-with-beard-appeasing-hunger-while-dining-alone-modern-restaurant-sunny-day-eating-meal-with-knife-fork_273609-1966.jpg",
        },
      ]}
      kpiItems={[
        {
          value: "4.9",
          label: "Google Rating",
        },
        {
          value: "5k+",
          label: "Satisfied Guests",
        },
        {
          value: "15+",
          label: "Signature Dishes",
        },
      ]}
      title="Guest Experiences"
      description="Hear what our patrons say about their authentic culinary journey."
    />
  </div>

  <div id="location" data-section="location">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "l1",
          title: "Opening Hours",
          content: "Monday-Sunday: 11:00 - 22:00",
        },
        {
          id: "l2",
          title: "Address",
          content: "Mannheim, Germany - Authentic Dining District",
        },
        {
          id: "l3",
          title: "Contact",
          content: "WhatsApp: +49 123 456 7890 | Email: contact@syrisches-haus.de",
        },
      ]}
      sideTitle="Our Location"
      faqsAnimation="slide-up"
    />
  </div>

  <div id="reservations" data-section="reservations">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      tag="Reserve Your Table"
      title="Experience The Magic"
      description="Secure your table for an evening of authentic Syrian dining and hospitality."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "Home",
              href: "#",
            },
            {
              label: "Menu",
              href: "#menu",
            },
            {
              label: "Reservations",
              href: "#reservations",
            },
          ],
        },
        {
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Jobs",
              href: "#",
            },
            {
              label: "Press",
              href: "#",
            },
          ],
        },
        {
          items: [
            {
              label: "FAQs",
              href: "#",
            },
            {
              label: "Contact",
              href: "#location",
            },
            {
              label: "Legal",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Syrisches Haus"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
