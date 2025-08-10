import { Card, CardContent } from "@/components/ui/card";
import { Award, Users, Target, CheckCircle } from "lucide-react";

export default function AboutSection() {
  const qualifications = [
    "Graduado en Ciencias de la Computación",
    "Más de 20 años en telecomunicaciones e IT", 
    "Certificaciones Microsoft Azure y Security",
    "Certificado en Instalaciones de Baja Tensión",
    "Google Project Management Certificate",
    "Cisco CCNA y Nokia Siemens Networks"
  ];

  const expertise = [
    {
      icon: Award,
      title: "Experiencia Profesional",
      description: "Más de dos décadas trabajando en empresas líderes del sector tecnológico y energético, incluyendo Babel, Telefónica, Nokia Siemens Networks.",
      color: "energy-green"
    },
    {
      icon: Users,
      title: "Enfoque en el Cliente",
      description: "Especialista en resolución de problemas complejos con capacidad de trabajo en equipo e individual. Orientado a objetivos y resultados.",
      color: "tech-blue"
    },
    {
      icon: Target,
      title: "Convergencia Tecnológica",
      description: "Apasionado por la convergencia entre tecnología y eficiencia energética, combinando expertise en IT con soluciones renovables.",
      color: "energy-green"
    }
  ];

  return (
    <section id="sobre-nosotros" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-dark mb-4">
            Sobre MMC Energías
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Dirigido por Matías Moavro Calvo, profesional con sólida experiencia en tecnología 
            y especialización en energías renovables para el sector doméstico.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Professional Profile */}
          <Card className="bg-gradient-to-br from-energy-green/5 to-tech-blue/5 rounded-2xl p-8">
            <CardContent className="p-0">
              <h3 className="text-2xl font-bold text-neutral-dark mb-6">Perfil Profesional</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Graduado en Ciencias de la Computación con amplia experiencia en telecomunicaciones, 
                IT y redes de datos. Especializado en la convergencia entre tecnología y eficiencia 
                energética, ofreciendo soluciones integrales para el hogar.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Profesional orientado a la resolución de problemas, con capacidad demostrada para 
                trabajar bajo presión y liderar proyectos complejos. Experiencia en empresas líderes 
                del sector tecnológico y energético.
              </p>
              
              <h4 className="text-lg font-semibold text-neutral-dark mb-4">Certificaciones y Formación:</h4>
              <div className="grid grid-cols-1 gap-2">
                {qualifications.map((qual, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-energy-green mr-3 flex-shrink-0" />
                    <span className="text-gray-600 text-sm">{qual}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Expertise Areas */}
          <div className="space-y-6">
            {expertise.map((item, index) => {
              const Icon = item.icon;
              return (
                <Card key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-0">
                    <div className="flex items-start">
                      <div className={`w-12 h-12 bg-${item.color}/10 rounded-xl flex items-center justify-center mr-4 flex-shrink-0`}>
                        <Icon className={`h-6 w-6 text-${item.color}`} />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-neutral-dark mb-2">{item.title}</h4>
                        <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Company Values */}
        <Card className="bg-gradient-to-r from-energy-green to-tech-blue rounded-2xl p-8 text-white text-center">
          <CardContent className="p-0">
            <h3 className="text-2xl font-bold mb-4">Nuestro Compromiso</h3>
            <p className="text-lg opacity-90 max-w-4xl mx-auto">
              En MMC Energías combinamos la excelencia técnica con un enfoque personalizado, 
              ofreciendo soluciones energéticas sostenibles respaldadas por décadas de experiencia 
              en tecnología y telecomunicaciones.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}