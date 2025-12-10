import { Leaf, ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "var(--gradient-hero)" }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Floating Leaves */}
      <div className="absolute top-20 left-10 animate-float opacity-20">
        <Leaf size={80} className="text-primary-foreground" />
      </div>
      <div
        className="absolute bottom-32 right-16 animate-float opacity-20"
        style={{ animationDelay: "1s" }}
      >
        <Leaf size={60} className="text-primary-foreground rotate-45" />
      </div>
      <div
        className="absolute top-1/3 right-1/4 animate-float opacity-15"
        style={{ animationDelay: "2s" }}
      >
        <Leaf size={40} className="text-primary-foreground -rotate-12" />
      </div>

      <div className="container-custom relative z-10 pt-20">
        <div className="flex flex-col items-center text-center px-4 md:px-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-full px-4 py-2 mb-8 animate-fadeUp">
            <Leaf size={16} className="text-accent" />
            <span className="text-primary-foreground text-sm font-medium">
              Agricultura sustentável
            </span>
          </div>

          {/* H1 - Company Name */}
          <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-extrabold text-primary-foreground mb-6 animate-fadeUp" style={{ animationDelay: "0.1s" }}>
            Green Effect
          </h1>

          {/* H2 - Description */}
          <h2 className="text-xl md:text-2xl lg:text-3xl text-primary-foreground/90 max-w-3xl mb-4 animate-fadeUp font-heading font-semibold" style={{ animationDelay: "0.2s" }}>
            Fertilizantes inovadores que fortalecem o solo e impulsionam sua produção
          </h2>

          {/* Slogan */}
          <p className="text-lg md:text-xl text-accent font-semibold italic mb-10 animate-fadeUp" style={{ animationDelay: "0.3s" }}>
            "Cultivando soluções, colhendo resultados!"
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 animate-fadeUp" style={{ animationDelay: "0.4s" }}>
            <a
              href="https://wa.me/5515998405625?text=Olá! Gostaria de saber mais sobre os produtos da Green Effect."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hero inline-flex items-center justify-center gap-2"
            >
              Fale conosco
              <ArrowRight size={20} />
            </a>
            <a
              href="https://greeneffect.egestor.com.br/vitrine/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hero-outline inline-flex items-center justify-center gap-2"
            >
              Conheça nossos produtos
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default Hero;
