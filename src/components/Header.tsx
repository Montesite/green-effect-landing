import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isVitrinePage = location.pathname === "/vitrine";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Início", href: "#inicio" },
    { label: "Sobre", href: "#sobre" },
    { label: "Produtos", href: "#produtos" },
    { label: "Nossa missão", href: "#missao" },
    { label: "Contato", href: "#contato" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    if (isVitrinePage) {
      // Navigate to home page with anchor
      return; // Let the default link behavior work
    }
    e.preventDefault();
    scrollToSection(href);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-20 transition-all duration-300 ${
        isScrolled || isVitrinePage
          ? "bg-background/95 backdrop-blur-md shadow-soft"
          : "bg-transparent"
      }`}
    >
      <div className="container-custom">
        <nav className="flex items-center justify-between h-20 px-4 md:px-8">
          {/* Logo */}
          {isVitrinePage ? (
            <Link to="/" className="flex items-center">
              <img
                src="/logo-green-effect.png"
                alt="Green Effect Logo"
                className="h-20 md:h-[104px] w-auto"
              />
            </Link>
          ) : (
            <a
              href="#inicio"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("#inicio");
              }}
              className="flex items-center"
            >
              <img
                src="/logo-green-effect.png"
                alt="Green Effect Logo"
                className="h-20 md:h-[104px] w-auto"
              />
            </a>
          )}

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={isVitrinePage ? `/${item.href}` : item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="font-semibold transition-colors text-primary hover:text-accent"
              >
                {item.label}
              </a>
            ))}
            <Link
              to="/vitrine"
              className="font-semibold transition-colors text-primary hover:text-accent"
            >
              Vitrine
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 transition-colors text-primary"
            aria-label={isMobileMenuOpen ? "Fechar menu" : "Abrir menu"}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </nav>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-background border-t border-border animate-fadeIn">
            <div className="flex flex-col py-4 px-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={isVitrinePage ? `/${item.href}` : item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="py-3 px-4 font-semibold text-primary hover:text-accent hover:bg-secondary rounded-lg transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <Link
                to="/vitrine"
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-3 px-4 font-semibold text-primary hover:text-accent hover:bg-secondary rounded-lg transition-colors"
              >
                Vitrine
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
