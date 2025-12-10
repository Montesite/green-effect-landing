import { Calendar, TrendingUp, Leaf, Award } from "lucide-react";

const About = () => {
  const milestones = [
    {
      year: "2023",
      title: "O início",
      description: "Nascemos como representante comercial, com o propósito de conectar produtores a soluções de qualidade.",
      icon: Calendar,
    },
    {
      year: "2025",
      title: "Nossa própria linha",
      description: "Lançamos nossa linha exclusiva de fertilizantes e adjuvantes, fruto de muita dedicação e inovação.",
      icon: TrendingUp,
    },
    {
      year: "Hoje",
      title: "Rumo a novas conquistas",
      description: "Continuamos expandindo, levando sustentabilidade e resultados para produtores em todo o Brasil.",
      icon: Award,
    },
  ];

  return (
    <section id="sobre" className="section-padding bg-secondary">
      <div className="container-custom">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 mb-6">
            <Leaf size={16} className="text-primary" />
            <span className="text-primary text-sm font-semibold">Nossa história</span>
          </div>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-6">
            Sobre a Green Effect
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            Em 2023, a empresa nasceu com o propósito de ser representante comercial de algumas marcas. Mas os planos de Deus eram maiores, e em 2025, a Green Effect lançou sua própria linha de fertilizantes e adjuvantes. Seguimos rumo a novas conquistas.
          </p>
        </div>

        {/* Timeline */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {milestones.map((milestone, index) => (
            <div
              key={milestone.year}
              className="card-elevated text-center group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <milestone.icon
                  size={28}
                  className="text-primary group-hover:text-primary-foreground transition-colors"
                />
              </div>
              <span className="inline-block text-accent font-bold text-xl mb-2">
                {milestone.year}
              </span>
              <h3 className="font-heading text-xl font-bold text-foreground mb-3">
                {milestone.title}
              </h3>
              <p className="text-muted-foreground">
                {milestone.description}
              </p>
            </div>
          ))}
        </div>

        {/* Market Info */}
        <div className="mt-16 text-center">
          <div className="inline-block bg-accent/10 rounded-2xl px-8 py-6">
            <p className="text-foreground font-medium">
              <span className="text-accent font-bold">Mercado de atuação:</span>{" "}
              Hortifruti e cereais
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
