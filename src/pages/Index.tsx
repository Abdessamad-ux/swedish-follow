import { Instagram, MessageCircle } from "lucide-react";
import Header from "@/components/Header";
import PriceCard from "@/components/PriceCard";
import TestimonialCard from "@/components/TestimonialCard";
import TrustSection from "@/components/TrustSection";
import ContactSection from "@/components/ContactSection";
import CoursesSection from "@/components/CoursesSection";
import FAQ from "@/components/FAQ";

const Index = () => {
  const instagramPackages = [
    {
      title: "Instagram Followers",
      price: "500 Followers / kr 28.99",
      features: [
        "Högkvalitativa följare (konton med profilbilder och aktiva följare, inte bottar.)",
        "Omedelbar leverans — följare anländer inom 1 till 10 minuter.",
        "Gör ditt konto offentligt"
      ],
      paypalLink: "https://www.paypal.com/ncp/payment/2NQCJQR93ZRAQ",
      icon: <Instagram className="w-8 h-8 text-primary" />,
      variant: 'instagram' as const
    },
    {
      title: "Instagram Followers",
      price: "1k Followers + 100 Likes / kr 46.99",
      features: [],
      paypalLink: "https://www.paypal.com/ncp/payment/4GAXPLR2GRCLN",
      icon: <Instagram className="w-8 h-8 text-primary" />,
      variant: 'instagram' as const
    },
    {
      title: "Instagram Followers",
      price: "2k Followers + 250 Likes / kr 84.99",
      features: [],
      paypalLink: "https://www.paypal.com/ncp/payment/YLH3L9G9WZU9N",
      icon: <Instagram className="w-8 h-8 text-primary" />,
      variant: 'instagram' as const,
      popular: true
    },
    {
      title: "Instagram Followers", 
      price: "5k Followers + 550 Likes / kr 197.99",
      features: [],
      paypalLink: "https://www.paypal.com/ncp/payment/6HSATSGNZNAKY",
      icon: <Instagram className="w-8 h-8 text-primary" />,
      variant: 'instagram' as const
    }
  ];

  const tiktokPackages = [
    {
      title: "TikTok Followers",
      price: "500 Followers / kr 28.99",
      features: [
        "Högkvalitativa TikTok-följare",
        "Snabb leverans — börjar inom 5–15 minuter",
        "100 % säkert och tryggt"
      ],
      paypalLink: "https://www.paypal.com/ncp/payment/QD4TF8VVPSK5Q",
      icon: <MessageCircle className="w-8 h-8 text-tiktok" />,
      variant: 'tiktok' as const
    },
    {
      title: "TikTok Followers",
      price: "1k Followers / kr 46.99",
      features: [],
      paypalLink: "https://www.paypal.com/ncp/payment/YCXPFYSBMKLD8",
      icon: <MessageCircle className="w-8 h-8 text-tiktok" />,
      variant: 'tiktok' as const
    },
    {
      title: "TikTok Followers",
      price: "2k Followers / kr 84.99",
      features: [],
      paypalLink: "https://www.paypal.com/ncp/payment/VA4ULK8PWXSY2",
      icon: <MessageCircle className="w-8 h-8 text-tiktok" />,
      variant: 'tiktok' as const,
      popular: true
    },
    {
      title: "TikTok Followers",
      price: "5k Followers / kr 197.99",
      features: [],
      paypalLink: "https://www.paypal.com/ncp/payment/YWA9DVWKVTHFU",
      icon: <MessageCircle className="w-8 h-8 text-tiktok" />,
      variant: 'tiktok' as const
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <Header />

      <main className="max-w-7xl mx-auto px-4">
        {/* Instagram Section */}
        <section className="py-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient-primary">
            Instagram-följare
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
            Öka din Instagram-närvaro med riktiga aktiva följare
            </p>
            
            {/* YouTube Video */}
            <div className="max-w-md mx-auto mb-8">
              <div className="relative rounded-xl overflow-hidden shadow-2xl">
                <iframe
                  src="https://www.youtube.com/embed/qKzJBlCQ5KE"
                  title="Instagram Growth Video"
                  className="w-full h-[500px]"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {instagramPackages.map((pkg, index) => (
              <PriceCard
                key={index}
                title={pkg.title}
                price={pkg.price}
                features={pkg.features}
                paypalLink={pkg.paypalLink}
                icon={pkg.icon}
                variant={pkg.variant}
                popular={pkg.popular}
              />
            ))}
          </div>
        </section>

        {/* TikTok Section */}
        <section className="py-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient-tiktok">
            TikTok-följare
            </h2>
            <p className="text-xl text-muted-foreground">
            Boosta din TikTok med autentiska följare och engagemang
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {tiktokPackages.map((pkg, index) => (
              <PriceCard
                key={index}
                title={pkg.title}
                price={pkg.price}
                features={pkg.features}
                paypalLink={pkg.paypalLink}
                icon={pkg.icon}
                variant={pkg.variant}
                popular={pkg.popular}
              />
            ))}
          </div>
        </section>

        {/* Results Section */}
        <section className="py-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient-primary">
            Verkliga resultat från riktiga kunder
            </h2>
            <p className="text-xl text-muted-foreground">
            Se den otroliga tillväxt våra kunder uppnår
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <TestimonialCard
              image="https://i.postimg.cc/qRvGggcG/Screenshot-2025-08-04-203941.png"
              alt="Instagram Followers Results"
              rating={5}
            />
            <TestimonialCard
              image="https://i.postimg.cc/4355Jpcd/Screenshot-2025-08-04-203955.png"
              alt="Instagram Followers Delivery"
              rating={5}
            />
          </div>
        </section>

        {/* Courses Section */}
        <CoursesSection />

        {/* Trust Section */}
        <TrustSection />

        {/* Customer Testimonials */}
        <section className="py-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient-primary">
            Vad våra kunder säger
            </h2>
            <p className="text-xl text-muted-foreground">
            Gå med tusentals nöjda kunder världen över
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <TestimonialCard
              image="https://i.postimg.cc/Gm3D1BqT/1.jpg"
              alt="Happy Customer"
              rating={5}
            />
            <TestimonialCard
              image="https://i.postimg.cc/rsJphj6n/2.jpg"
              alt="Satisfied Client"
              rating={5}
            />
            <TestimonialCard
              image="https://i.postimg.cc/XvCYM4Sy/3.jpg"
              alt="Verified Buyer"
              rating={5}
            />
          </div>
        </section>

        {/* FAQ Section */}
        <FAQ />

        {/* Contact Section */}
        <ContactSection />
      </main>

      {/* Footer */}
      <footer className="relative overflow-hidden mt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10" />
        <div className="relative max-w-7xl mx-auto px-4 py-16 text-center">
          <div className="mb-8">
            <h3 className="text-3xl font-bold mb-4 text-gradient-primary floating">
            Sociala följare Pro
            </h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Öka din närvaro på sociala medier med högkvalitativa följare och engagemang. 
            Betrott av över 50 000 kunder världen över.
            </p>
          </div>
          
          <div className="flex justify-center items-center gap-8 mb-8">
            <a 
              href="https://www.instagram.com/anezom.1/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary hover:scale-110 transition-transform duration-300"
            >
              <Instagram className="w-8 h-8" />
            </a>
            <a 
              href="https://wa.me/31637630250" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-success hover:scale-110 transition-transform duration-300"
            >
              <MessageCircle className="w-8 h-8" />
            </a>
          </div>
          
          <div className="text-sm text-muted-foreground">
            <p>&copy; Karriärmästare 2020–2025. Alla rättigheter förbehållna.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
