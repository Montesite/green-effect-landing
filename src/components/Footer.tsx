import { Leaf, Phone, Mail, MapPin, Instagram } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="container-custom section-padding pb-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-primary-foreground/10 rounded-xl flex items-center justify-center">
                <Leaf size={24} className="text-accent" />
              </div>
              <span className="font-heading font-bold text-2xl">
                Green Effect
              </span>
            </div>
            <p className="text-primary-foreground/70 mb-4 max-w-md">
              Fertilizantes inovadores e ecológicos que fortalecem o solo, impulsionam a produção e respeitam o meio ambiente.
            </p>
            <p className="text-accent font-semibold italic">
              "Cultivando soluções, colhendo resultados!"
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-4">
              Navegação
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Início", href: "#inicio" },
                { label: "Sobre", href: "#sobre" },
                { label: "Produtos", href: "#produtos" },
                { label: "Nossa missão", href: "#missao" },
                { label: "Contato", href: "#contato" },
              ].map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.href);
                    }}
                    className="text-primary-foreground/70 hover:text-accent transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="https://greeneffect.egestor.com.br/vitrine/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-foreground/70 hover:text-accent transition-colors"
                >
                  Vitrine
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-4">
              Contato
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+5515998405625"
                  className="flex items-center gap-2 text-primary-foreground/70 hover:text-accent transition-colors"
                >
                  <Phone size={16} />
                  (15) 99840-5625
                </a>
              </li>
              <li>
                <a
                  href="mailto:green.effect@icloud.com"
                  className="flex items-center gap-2 text-primary-foreground/70 hover:text-accent transition-colors"
                >
                  <Mail size={16} />
                  green.effect@icloud.com
                </a>
              </li>
              <li className="flex items-start gap-2 text-primary-foreground/70">
                <MapPin size={16} className="flex-shrink-0 mt-1" />
                <span>Av. Edward Fru-Fru Marciano da Silva, 446, Jd São Guilherme - Sorocaba/SP</span>
              </li>
              <li>
                <a
                  href="https://instagram.com/green.effect_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-primary-foreground/70 hover:text-accent transition-colors"
                >
                  <Instagram size={16} />
                  @green.effect_
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-primary-foreground/50 text-sm">
              © {currentYear} Green Effect Comércio e Representação Ltda. Todos os direitos reservados.
            </p>
            <p className="text-primary-foreground/50 text-sm">
              CNPJ: 47.895.160/0001-00
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
