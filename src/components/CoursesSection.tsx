import { BookOpen, DollarSign, TrendingUp, Users, Zap, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";

const CoursesSection = () => {
  const learningCards = [
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Fundamentos del negocio",
      items: [
        "Cómo funciona este modelo de negocio (y por qué sigue funcionando en 2025)",
        "Cómo encontrar proveedores confiables y económicos",
        "Estrategias de precios para máxima ganancia"
      ]
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: "Creación de sitio web",
      items: [
        "Cómo crear un sitio web profesional de reventa 100 % GRATIS",
        "Nuestras plantillas y guías paso a paso",
        "Optimización para conversiones"
      ]
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Adquisición de clientes",
      items: [
        "Métodos de tráfico gratuito (Instagram, TikTok, Reddit, SEO)",
        "Tráfico pagado (anuncios en Facebook/IG, Google Ads, Influencers)",
        "Optimización de conversiones"
      ]
    }
  ];

  const coursePlans = [
    {
      name: "Start",
      price: "kr 140.99",
      description: "engångsbetalning",
      features: [
        "Hela e-bokskursen",
        "Grundläggande installationsguide",
        "Lista över leverantörer",
        "E-postsupport"
      ],
      paypalLink: "https://www.paypal.com/ncp/payment/REXJAN6VWGYWN",
      popular: false
    },
    {
      name: "Premium",
      price: "kr 470.99",
      description: "engångsbetalning",
      features: [
        "Allt i Start",
        "Fullständiga videotutorials",
        "Support med inspelade live-samtal",
        "Avancerade trafikmetoder",
        "Skalningsstrategier",
        "Butiksinställning",
        "Varumärkespaket"
      ],
      paypalLink: "https://www.paypal.com/ncp/payment/K92FTPLH2X3HL",
      popular: true
    },
    {
      name: "VIP",
      price: "kr 1410.99",
      description: "engångsbetalning",
      features: [
        "Allt i Premium",
        "Fullständig butiksinställning",
        "Anpassad domän",
        "Varumärke och logotyp",
        "Instagram-sidinställning",
        "Förinstallerade produkter",
        "Individuellt strategisamtal"
      ],
      paypalLink: "https://www.paypal.com/ncp/payment/7T8MZ5PRFV784",
      popular: false
    }
  ];

  return (
    <div className="py-20">
      {/* Ebook Section */}
      <section className="mb-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient-primary">
            Starta ditt onlineföretag idag
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
            Vill du tjäna 100 dollar om dagen genom att sälja följare vidare, precis som jag gör? Lär dig att bygga upp en 
            lönsam återförsäljningsverksamhet på sociala medier från grunden.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="card-premium">
                <img 
                  src="https://i.postimg.cc/zG13WxZJ/1749594663.png" 
                  alt="Social Media Reselling Ebook"
                  className="w-full rounded-2xl"
                />
              </div>
            </div>
            
            <div className="order-1 lg:order-2">
              <h3 className="text-2xl font-bold mb-8 text-gradient-primary">
              Du kommer att lära dig hur du:
              </h3>
              <ul className="space-y-4">
                {[
                  "Bygg en gratis professionell webbplats med betalningsintegration",
                  "Skapa högkvalitativa professionella inlägg",
                  "Designa professionella inlägg med Canva", 
                  "Utveckla en professionell Instagram-sida för att locka trafik",
                  "Generera gratis trafik effektivt",
                  "Få tillgång till betald trafik från 10 kr ",
                  "Hitta prisvärda tjänster för återförsäljning",
                  "Uppnå 90% vinst med gratis trafik"
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Course Section */}
      <section className="relative">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 via-transparent to-primary/10" />
        
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient-primary">
            Mästarkurs i återförsäljning av sociala medier
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
            Den här omfattande kursen täcker allt du behöver för att lansera och skala upp 
            ditt företag som säljer vidare på sociala medier
            </p>
          </div>

          {/* Learning Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {learningCards.map((card, index) => (
              <div key={index} className="card-premium">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-lg bg-primary/20 text-primary">
                    {card.icon}
                  </div>
                  <h3 className="text-lg font-semibold">{card.title}</h3>
                </div>
                <ul className="space-y-3">
                  {card.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Course Plans */}
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4 text-gradient-primary">
            Välj din plan
            </h3>
            <p className="text-lg text-muted-foreground">
            Välj det paket som passar dina behov och starta din återförsäljningsverksamhet idag
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {coursePlans.map((plan, index) => (
              <div 
                key={index}
                className={`card-premium ${plan.popular ? 'ring-2 ring-primary scale-105' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <div className="bg-gradient-to-r from-primary to-secondary px-4 py-1 rounded-full text-sm font-semibold text-white flex items-center gap-1">
                      <Crown className="w-4 h-4" />
                      MOST POPULAR
                    </div>
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold mb-2 text-gradient-primary">
                    {plan.name}
                  </h3>
                  <div className="text-4xl font-bold text-primary mb-2">
                    {plan.price}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {plan.description}
                  </p>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <Zap className="w-4 h-4 text-success mt-1 flex-shrink-0" />
                      <span className="text-muted-foreground text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button asChild className="btn-premium w-full">
                  <a href={plan.paypalLink} target="_blank" rel="noopener noreferrer">
                    <DollarSign className="w-4 h-4 mr-2" />
                    Get {plan.name}
                  </a>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CoursesSection;
