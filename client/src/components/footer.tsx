import { Link } from "wouter";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const services = [
    "Paneles Solares",
    "Solar Térmica", 
    "Almacenamiento",
    "Geotermia",
    "Servicios IT"
  ];

  const quickLinks = [
    { label: "Inicio", section: "inicio" },
    { label: "Servicios", section: "servicios" },
    { label: "Sobre Nosotros", section: "sobre-nosotros" },
    { label: "Proyectos", section: "proyectos" },
    { label: "Contacto", section: "contacto" }
  ];

  const socialLinks = [
    { icon: "fab fa-linkedin-in", href: "#", label: "LinkedIn" },
    { icon: "fab fa-twitter", href: "#", label: "Twitter" },
    { icon: "fab fa-facebook-f", href: "#", label: "Facebook" },
    { icon: "fab fa-instagram", href: "#", label: "Instagram" }
  ];

  return (
    <footer className="bg-neutral-dark text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold text-energy-green mb-4">MMC Energías</h3>
            <p className="text-gray-300 mb-6 max-w-md">
              Especialistas en instalaciones domésticas de energía renovable. Transformamos 
              su hogar con soluciones sostenibles y eficientes.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-energy-green/20 rounded-lg flex items-center justify-center hover:bg-energy-green transition-colors duration-200"
                >
                  <i className={social.icon}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Servicios</h4>
            <ul className="space-y-2 text-gray-300">
              {services.map((service, index) => (
                <li key={index}>
                  <a href="#" className="hover:text-energy-green transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Enlaces</h4>
            <ul className="space-y-2 text-gray-300">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  {link.section ? (
                    <button
                      onClick={() => scrollToSection(link.section)}
                      className="hover:text-energy-green transition-colors"
                    >
                      {link.label}
                    </button>
                  ) : (
                    <a href={link.href} className="hover:text-energy-green transition-colors">
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-300 text-sm">
            © 2024 MMC Energías. Todos los derechos reservados.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-300 hover:text-energy-green text-sm transition-colors">
              Política de Privacidad
            </a>
            <a href="#" className="text-gray-300 hover:text-energy-green text-sm transition-colors">
              Términos de Uso
            </a>
            <a href="#" className="text-gray-300 hover:text-energy-green text-sm transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
