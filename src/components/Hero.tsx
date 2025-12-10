import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-[115vh] flex items-center justify-center overflow-hidden bg-forest"
    >
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/videos/hero-background.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-forest/70 via-forest/60 to-forest/80" />

      <div className="container-custom relative z-10 pt-20">
        <div className="flex flex-col items-center text-center px-4 md:px-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-full px-4 py-2 mb-8 animate-fadeUp">
            <span className="text-primary-foreground text-sm font-medium">
              🌿 Agricultura sustentável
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
