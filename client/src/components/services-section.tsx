import { Card, CardContent } from "@/components/ui/card";
import { 
  Sun, 
  Cpu, 
  TrendingUp, 
  Settings, 
  Handshake 
} from "lucide-react";

export default function ServicesSection() {
  const mainServices = [
    {
      icon: Sun,
      title: "Instalaciones Solares Domésticas",
      description: "Especialistas en instalaciones fotovoltaicas y solar térmica para viviendas. Sistemas personalizados que maximizan el ahorro energético y la autonomía de su hogar.",
      color: "energy-green",
      features: [
        "Paneles solares fotovoltaicos",
        "Solar térmica para piscinas", 
        "Calefacción por aerotermia",
        "Sistemas de almacenamiento"
      ]
    },
    {
      icon: Cpu,
      title: "Servicios IT y Telecomunicaciones",
      description: "Soluciones tecnológicas integrales con más de 20 años de experiencia en redes, sistemas y telecomunicaciones. Desde infraestructura hasta monitorización avanzada.",
      color: "tech-blue",
      features: [
        "Administración de redes y servidores",
        "Sistemas de monitorización 24/7",
        "Infraestructura de telecomunicaciones", 
        "Soporte técnico especializado"
      ]
    }
  ];

  const additionalServices = [
    {
      icon: TrendingUp,
      title: "Estudios Energéticos",
      description: "Análisis de viabilidad y optimización del consumo",
      color: "energy-green"
    },
    {
      icon: Settings,
      title: "Mantenimiento", 
      description: "Servicios preventivos y correctivos especializados",
      color: "tech-blue"
    },
    {
      icon: Handshake,
      title: "Garantía y Soporte",
      description: "Servicio técnico y garantías extendidas",
      color: "gray-600"
    }
  ];

  return (
    <section id="servicios" className="py-20 bg-neutral-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-dark mb-4">
            Nuestros Servicios
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ofrecemos soluciones completas en energías renovables domésticas,
            adaptadas a las necesidades específicas de cada hogar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {mainServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <CardContent className="p-0">
                  <div className="flex items-center mb-6">
                    <div className={`w-16 h-16 bg-${service.color}/10 rounded-xl flex items-center justify-center mr-4`}>
                      <Icon className={`h-8 w-8 text-${service.color}`} />
                    </div>
                    <h3 className="text-2xl font-bold text-neutral-dark">{service.title}</h3>
                  </div>

                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-gray-700">
                        <i className={`fas fa-check-circle text-${service.color} mr-3`}></i>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {additionalServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300">
                <CardContent className="p-0">
                  <div className={`w-12 h-12 bg-${service.color}/10 rounded-lg flex items-center justify-center mb-4`}>
                    <Icon className={`h-6 w-6 text-${service.color}`} />
                  </div>
                  <h4 className="text-lg font-semibold text-neutral-dark mb-2">{service.title}</h4>
                  <p className="text-gray-600 text-sm">{service.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
