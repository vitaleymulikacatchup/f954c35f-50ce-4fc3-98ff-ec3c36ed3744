"use client"
import { ThemeProvider } from "@/providers/ThemeProvider";
import NavbarLayoutFloatingOverlay from "@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay";
import HeroBillboard from "@/components/sections/hero/HeroBillboard";
import SplitAbout from "@/components/sections/about/SplitAbout";
import FeatureCardThree from "@/components/sections/feature/featureCardThree/FeatureCardThree";
import SocialProofOne from "@/components/sections/socialProof/SocialProofOne";
import ContactSplit from "@/components/sections/contact/ContactSplit";
import FooterBase from "@/components/sections/footer/FooterBase";
import { CheckCircle } from "lucide-react";

const assetMap = [
  { "id": "hero-background", "url": "https://images.pexels.com/photos/34332317/pexels-photo-34332317.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", "alt": "modern office workspace - Photo by Pew Nguyen" },
  { "id": "about-image", "url": "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", "alt": "Top view of a diverse team collaborating in an office setting with laptops and tablets, promoting cooperation." },
  { "id": "feature-1-image", "url": "https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", "alt": "Close-up of a computer screen displaying programming code in a dark environment." },
  { "id": "feature-2-image", "url": "https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", "alt": "Detailed image of a server rack with glowing lights in a modern data center." },
  { "id": "feature-3-image", "url": "https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", "alt": "Close-up view of a mouse cursor over digital security text on display." },
  { "id": "contact-image", "url": "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", "alt": "Top view of a diverse team collaborating in an office setting with laptops and tablets, promoting cooperation." },
  { "id": "microsoft-logo", "url": "https://images.pexels.com/photos/10142683/pexels-photo-10142683.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", "alt": "Interior view of Microsoft office with logo on wooden wall in Brussels, Belgium." },
  { "id": "google-logo", "url": "https://images.pexels.com/photos/9949424/pexels-photo-9949424.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", "alt": "A vibrant retro Apple logo with rainbow colors on a sleek black background." },
  { "id": "apple-logo", "url": "https://images.pexels.com/photos/9949426/pexels-photo-9949426.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", "alt": "Vibrant Apple logo design featuring rainbow colors on a white background." },
  { "id": "amazon-logo", "url": "https://images.pexels.com/photos/9949424/pexels-photo-9949424.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", "alt": "A vibrant retro Apple logo with rainbow colors on a sleek black background." },
  { "id": "facebook-logo", "url": "https://images.pexels.com/photos/267399/pexels-photo-267399.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", "alt": "Close-up view of the Facebook app logo on a digital screen with blurred background." },
  { "id": "ibm-logo", "url": "https://images.pexels.com/photos/9949424/pexels-photo-9949424.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", "alt": "A vibrant retro Apple logo with rainbow colors on a sleek black background." },
  { "id": "oracle-logo", "url": "https://images.pexels.com/photos/9949424/pexels-photo-9949424.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", "alt": "A vibrant retro Apple logo with rainbow colors on a sleek black background." }
];

export default function Page() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          navItems={[
            { name: "Home", id: "home" },
            { name: "About", id: "about" },
            { name: "Services", id: "services" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="TechFirm"
          buttonText="Join Now"
          buttonVariant="text-stagger"
        />
      </div>
      <div id="hero" data-section="hero" className="scroll-mt-24">
        <HeroBillboard
          title="Welcome to TechFirm"
          description="Innovative solutions for a digital world"
          tag="Featured"
          imageSrc="https://images.pexels.com/photos/34332317/pexels-photo-34332317.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          buttons={[
            { text: "Get Started", href: "#about" },
            { text: "Learn More", href: "#services" }
          ]}
        />
      </div>
      <div id="about" data-section="about" className="scroll-mt-24">
        <SplitAbout
          title="About TechFirm"
          description="Committed to delivering cutting-edge technology solutions."
          bulletPoints={[
            { title: "Innovation", description: "We drive change with innovative technology.", icon: CheckCircle },
            { title: "Integrity", description: "Building trust through reliable services." }
          ]}
          imageSrc="https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
        />
      </div>
      <div id="feature" data-section="feature" className="scroll-mt-24">
        <FeatureCardThree
          title="Our Features"
          description="Explore our exceptional capabilities."
          features={[
            { id: "01", title: "Development", description: "Advanced software solutions.", imageSrc: "https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
            { id: "02", title: "Cloud Services", description: "Reliable cloud infrastructure.", imageSrc: "https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
            { id: "03", title: "Security", description: "Robust security measures.", imageSrc: "https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" }
          ]}
        />
      </div>
      <div id="socialProof" data-section="socialProof" className="scroll-mt-24">
        <SocialProofOne
          logos={[
            "https://images.pexels.com/photos/10142683/pexels-photo-10142683.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/9949424/pexels-photo-9949424.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/9949426/pexels-photo-9949426.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/9949424/pexels-photo-9949424.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/267399/pexels-photo-267399.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/9949424/pexels-photo-9949424.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/9949424/pexels-photo-9949424.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          ]}
          title="Trusted by Tech Leaders"
          description="Partners that rely on us for excellence."
        />
      </div>
      <div id="contact" data-section="contact" className="scroll-mt-24">
        <ContactSplit
          tag="Connect with Us"
          title="Stay in Touch"
          description="For inquiries and support, contact our team."
          imageSrc="https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          inputPlaceholder="Your email address"
          buttonText="Send"
          termsText="We value your privacy. Unsubscribe at any time."
        />
      </div>
      <div id="footer" data-section="footer" className="scroll-mt-24">
        <FooterBase
          columns={[
            {
              title: "Company",
              items: [
                { label: "About Us", href: "#about" },
                { label: "Careers", href: "#careers" }
              ]
            },
            {
              title: "Services",
              items: [
                { label: "Consulting", href: "#consulting" },
                { label: "Support", href: "#support" }
              ]
            }
          ]}
          copyrightText="© 2025 TechFirm"
        />
      </div>
    </ThemeProvider>
  );
}