import { Eye, Target, Heart, Leaf, Lightbulb, Award, Handshake, Globe } from "lucide-react";

const Mission = () => {
  const values = [
    { icon: Leaf, text: "Sustentabilidade que gera resultado" },
    { icon: Lightbulb, text: "Inovação a serviço do campo" },
    { icon: Award, text: "Qualidade em cada grão" },
    { icon: Handshake, text: "Parceria e confiança com o produtor" },
    { icon: Globe, text: "Responsabilidade com o planeta" },
  ];

  return (
    <section id="missao" className="section-padding" style={{ background: "var(--gradient-subtle)" }}>
      <div className="container-custom">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 mb-6">
            <Target size={16} className="text-primary" />
            <span className="text-primary text-sm font-semibold">Nosso propósito</span>
          </div>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-6">
            Nossa missão
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Cultivando o futuro com sustentabilidade
          </p>
        </div>

        {/* Vision and Mission Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
          {/* Vision */}
          <div className="card-elevated border-l-4 border-primary">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Eye size={28} className="text-primary" />
              </div>
              <div>
                <h3 className="font-heading text-xl font-bold text-foreground mb-3">
                  Visão
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Transformar a agricultura por meio de soluções sustentáveis que geram produtividade hoje e preservam o amanhã.
                </p>
              </div>
            </div>
          </div>

          {/* Mission */}
          <div className="card-elevated border-l-4 border-accent">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Target size={28} className="text-accent" />
              </div>
              <div>
                <h3 className="font-heading text-xl font-bold text-foreground mb-3">
                  Missão
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Oferecer fertilizantes inovadores e ecológicos que fortalecem o solo, impulsionam a produção e respeitam o meio ambiente.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2">
              <Heart size={24} className="text-primary" />
              <h3 className="font-heading text-2xl font-bold text-foreground">
                Nossos valores
              </h3>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {values.map((value, index) => (
              <div
                key={value.text}
                className="flex items-center gap-4 bg-card rounded-xl p-4 shadow-soft hover:shadow-elevated transition-shadow"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <value.icon size={22} className="text-primary" />
                </div>
                <span className="text-foreground font-medium">{value.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mission;
