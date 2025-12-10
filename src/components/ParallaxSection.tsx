import parallaxImage from "@/assets/parallax-nature.jpg";

const ParallaxSection = () => {
  return (
    <section className="relative h-[50vh] md:h-[60vh] overflow-hidden">
      {/* Parallax Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${parallaxImage})` }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-forest/40" />
      
      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="text-center px-4">
          <p className="font-heading text-2xl md:text-4xl lg:text-5xl font-bold text-primary-foreground drop-shadow-lg">
            Compromisso com a natureza
          </p>
          <p className="mt-4 text-lg md:text-xl text-primary-foreground/90 max-w-2xl mx-auto drop-shadow-md">
            Cultivando um futuro mais verde e sustentável
          </p>
        </div>
      </div>
    </section>
  );
};

export default ParallaxSection;
