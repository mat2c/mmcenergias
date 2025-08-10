import { ChevronDown, ArrowRight, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-energy-green/10 via-white to-tech-blue/10">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1509391366360-2e959784a276?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&h=1380"
          alt="Modern renewable energy facility"
          className="w-full h-full object-cover opacity-20"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-neutral-dark mb-6">
            El Futuro de la{" "}
            <span className="text-energy-green">Energía Renovable</span>
            <br />
            y la <span className="text-tech-blue">Tecnología</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Especialistas en soluciones de energía renovable e infraestructura IT.
            Transformamos ideas en proyectos sustentables y tecnológicamente avanzados.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => scrollToSection("servicios")}
              className="inline-flex items-center px-8 py-4 bg-energy-green text-white font-semibold rounded-xl hover:bg-energy-dark transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              size="lg"
            >
              <span>Nuestros Servicios</span>
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              onClick={() => scrollToSection("proyectos")}
              variant="outline"
              className="inline-flex items-center px-8 py-4 bg-white text-neutral-dark font-semibold rounded-xl border-2 border-gray-200 hover:border-energy-green transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              size="lg"
            >
              <span>Ver Proyectos</span>
              <Eye className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="h-8 w-8 text-energy-green" />
      </div>
    </section>
  );
}
