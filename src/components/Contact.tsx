import { Phone, Mail, MapPin, Clock, Instagram, ArrowRight } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      label: "Telefone",
      value: "(15) 99840-5625",
      href: "tel:+5515998405625",
    },
    {
      icon: Mail,
      label: "E-mail",
      value: "green.effect@icloud.com",
      href: "mailto:green.effect@icloud.com",
    },
    {
      icon: MapPin,
      label: "Endereço",
      value: "Av. Edward Fru-Fru Marciano da Silva, 446, Jd São Guilherme - Sorocaba/SP",
      href: "https://maps.google.com/?q=Av.+Edward+Fru-Fru+Marciano+da+Silva,+446,+Sorocaba+SP",
    },
    {
      icon: Clock,
      label: "Horário de funcionamento",
      value: "Segunda a Sexta: 07:30 às 18:00",
      href: null,
    },
  ];

  return (
    <section id="contato" className="section-padding bg-secondary">
      <div className="container-custom">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 mb-6">
            <Phone size={16} className="text-primary" />
            <span className="text-primary text-sm font-semibold">Fale conosco</span>
          </div>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-6">
            Entre em contato
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Estamos prontos para atender você e ajudar a encontrar as melhores soluções para sua produção.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-6">
            {contactInfo.map((info) => (
              <div
                key={info.label}
                className="card-elevated flex items-start gap-4"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <info.icon size={24} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-foreground mb-1">
                    {info.label}
                  </h3>
                  {info.href ? (
                    <a
                      href={info.href}
                      target={info.href.startsWith("http") ? "_blank" : undefined}
                      rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      {info.value}
                    </a>
                  ) : (
                    <p className="text-muted-foreground">{info.value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Social Media */}
            <div className="card-elevated">
              <h3 className="font-heading font-semibold text-foreground mb-4">
                Siga-nos nas redes sociais
              </h3>
              <a
                href="https://instagram.com/green.effect_"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground px-5 py-3 rounded-xl transition-colors group"
              >
                <Instagram size={22} />
                <span className="font-medium">@green.effect_</span>
              </a>
            </div>
          </div>

          {/* CTA Card */}
          <div
            className="rounded-3xl p-8 md:p-12 flex flex-col justify-center text-center"
            style={{ background: "var(--gradient-hero)" }}
          >
            <div className="w-20 h-20 bg-primary-foreground/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Phone size={36} className="text-primary-foreground" />
            </div>
            <h3 className="font-heading text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
              Quer saber mais sobre nossos produtos?
            </h3>
            <p className="text-primary-foreground/80 mb-8">
              Entre em contato pelo WhatsApp e receba atendimento personalizado da nossa equipe.
            </p>
            <a
              href="https://wa.me/5515998405625?text=Olá! Gostaria de saber mais sobre os produtos da Green Effect."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hero inline-flex items-center justify-center gap-2 mx-auto"
            >
              Falar no WhatsApp
              <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
