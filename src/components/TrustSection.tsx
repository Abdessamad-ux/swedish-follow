import { Award, Clock, Shield, Users, Headphones, DollarSign } from "lucide-react";

const benefits = [
  {
    icon: <Clock className="w-8 h-8" />,
    title: "Omedelbar leverans",
    description: "Dina följare börjar dyka upp inom några minuter efter köpet. Ingen väntetid!"
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: "100% säker",
    description: "Våra metoder är helt säkra och kommer inte att leda till att ditt konto blir avstängt."
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Följare av hög kvalitet",
    description: "Vi levererar riktiga högkvalitativa följare med profilbilder och aktivitet."
  },
  {
    icon: <Headphones className="w-8 h-8" />,
    title: "24/7 Support",
    description: "Vår kundsupport finns tillgänglig dygnet runt för att hjälpa dig."
  },
  {
    icon: <Award className="w-8 h-8" />,
    title: "Säker betalning",
    description: "Alla betalningar behandlas säkert med PayPal-kryptering."
  },
  {
    icon: <DollarSign className="w-8 h-8" />,
    title: "Pengarna-tillbaka-garanti",
    description: "Inte nöjd? Vi erbjuder 30 dagars pengarna-tillbaka-garanti."
  }
];

const TrustSection = () => {
  return (
    <section className="py-20 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
      
      <div className="relative max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient-primary">
          Varför välja oss?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Gå med tusentals nöjda kunder som litar på oss för sin tillväxt i sociala medier
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="card-premium text-center group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-6 flex justify-center">
                <div className="p-4 rounded-2xl bg-primary/20 text-primary group-hover:scale-110 transition-transform duration-300">
                  {benefit.icon}
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gradient-primary">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* Trust indicators */}
        <div className="mt-16 text-center">
          <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🔒</span>
              <span>SSL Säker</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">💳</span>
              <span>PayPal-skyddad</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">⭐</span>
              <span>4.9/5 Stjärnor</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">👥</span>
              <span>50,000+ Kunder</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;