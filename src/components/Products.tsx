import { Droplets, Sparkles, ArrowRight, CheckCircle } from "lucide-react";

const Products = () => {
  const products = [
    {
      title: "Fertilizantes",
      description: "Formulações inovadoras que nutrem o solo e potencializam a produtividade das suas culturas.",
      icon: Droplets,
      benefits: [
        "Nutrição completa para o solo",
        "Maior produtividade",
        "Fórmulas sustentáveis",
        "Resultados comprovados",
      ],
    },
    {
      title: "Adjuvantes",
      description: "Produtos que otimizam a aplicação e aumentam a eficiência dos tratamentos agrícolas.",
      icon: Sparkles,
      benefits: [
        "Melhor absorção foliar",
        "Redução de desperdício",
        "Compatibilidade ampla",
        "Tecnologia avançada",
      ],
    },
  ];

  return (
    <section id="produtos" className="section-padding bg-background">
      <div className="container-custom">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 mb-6">
            <Sparkles size={16} className="text-primary" />
            <span className="text-primary text-sm font-semibold">Nossas soluções</span>
          </div>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-6">
            Produtos Green Effect
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Soluções desenvolvidas para maximizar a produtividade do campo com responsabilidade ambiental.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {products.map((product, index) => (
            <div
              key={product.title}
              className="card-elevated group relative overflow-hidden"
            >
              {/* Gradient Background on Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative">
                <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                  <product.icon
                    size={36}
                    className="text-primary group-hover:text-primary-foreground transition-colors"
                  />
                </div>

                <h3 className="font-heading text-2xl font-bold text-foreground mb-4">
                  {product.title}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {product.description}
                </p>

                <ul className="space-y-3 mb-8">
                  {product.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center gap-3">
                      <CheckCircle size={18} className="text-accent flex-shrink-0" />
                      <span className="text-foreground">{benefit}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="https://greeneffect.egestor.com.br/vitrine/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary font-semibold hover:text-accent transition-colors"
                >
                  Ver na vitrine
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="https://greeneffect.egestor.com.br/vitrine/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-2"
          >
            Acessar vitrine completa
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Products;
