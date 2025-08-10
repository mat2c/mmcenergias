import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@shared/schema";
import { getProjectImage } from "./project-images";

export default function ProjectsSection() {
  const { data: projects, isLoading } = useQuery<Project[]>({
    queryKey: ["/api/projects"],
  });

  const getCategoryLabel = (category: string) => {
    const labels: Record<string, string> = {
      "energia-solar": "Energía Solar",
      "almacenamiento": "Almacenamiento", 
      "solar-termica": "Solar Térmica",
      "geotermica": "Geotérmica",
      "sistema-combinado": "Sistema Combinado",
      "monitorizacion": "Monitorización",
      "infraestructura-it": "Infraestructura IT"
    };
    return labels[category] || category;
  };

  const getCategoryColor = (category: string) => {
    if (category.includes("energia") || category.includes("solar")) {
      return "bg-energy-green/10 text-energy-green";
    }
    return "bg-tech-blue/10 text-tech-blue";
  };

  if (isLoading) {
    return (
      <section id="proyectos" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-dark mb-4">
              Proyectos Realizados
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <div className="w-full h-48 bg-gray-200 rounded-t-lg"></div>
                <CardContent className="p-6">
                  <div className="h-4 bg-gray-200 rounded w-1/3 mb-3"></div>
                  <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-full mb-4"></div>
                  <div className="flex justify-between">
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="proyectos" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-dark mb-4">
            Proyectos Realizados
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Descubra algunas de las instalaciones domésticas de energía renovable
            que hemos realizado para nuestros clientes en la Comunidad Valenciana.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects?.map((project) => (
            <Card
              key={project.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <img
                src={getProjectImage(project.category)}
                alt={project.title}
                className="w-full h-48 object-cover"
              />
              <CardContent className="p-6">
                <div className="flex items-center mb-3">
                  <Badge className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(project.category)}`}>
                    {getCategoryLabel(project.category)}
                  </Badge>
                </div>
                <h3 className="text-xl font-bold text-neutral-dark mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {project.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">
                    {project.location}
                  </span>
                  <button className={`font-medium text-sm transition-colors ${
                    project.category.includes("energia") || project.category.includes("solar")
                      ? "text-energy-green hover:text-energy-dark"
                      : "text-tech-blue hover:text-blue-700"
                  }`}>
                    Ver más <ArrowRight className="inline ml-1 h-3 w-3" />
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-energy-green to-tech-blue text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-200 transform hover:-translate-y-1">
            <span>Ver Todos los Proyectos</span>
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
