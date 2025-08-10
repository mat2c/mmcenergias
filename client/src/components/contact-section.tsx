import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertContactMessageSchema, type InsertContactMessage } from "@shared/schema";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send 
} from "lucide-react";

export default function ContactSection() {
  const { toast } = useToast();
  const [privacyAccepted, setPrivacyAccepted] = useState(false);

  const form = useForm<InsertContactMessage>({
    resolver: zodResolver(insertContactMessageSchema),
    defaultValues: {
      nombre: "",
      email: "",
      telefono: "",
      servicio: "",
      mensaje: "",
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: InsertContactMessage) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Mensaje enviado",
        description: "Gracias por contactarnos. Nos pondremos en contacto pronto.",
      });
      form.reset();
      setPrivacyAccepted(false);
    },
    onError: (error: any) => {
      toast({
        title: "Error al enviar mensaje",
        description: error.message || "Hubo un problema al enviar su mensaje. Inténtelo de nuevo.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertContactMessage) => {
    if (!privacyAccepted) {
      toast({
        title: "Política de privacidad",
        description: "Debe aceptar la política de privacidad para continuar.",
        variant: "destructive",
      });
      return;
    }
    contactMutation.mutate(data);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Ubicación",
      content: "Alcoy, Alicante (03803)\nZona de actuación: Alicante y provincia",
      color: "energy-green"
    },
    {
      icon: Phone,
      title: "Teléfono",
      content: "+34 644 43 36 00",
      color: "tech-blue"
    },
    {
      icon: Mail,
      title: "Email", 
      content: "info@mmcenergias.com",
      color: "energy-green"
    },
    {
      icon: Clock,
      title: "Horarios",
      content: "Lunes a Viernes: 8:00 - 18:00\nSábados: 9:00 - 14:00",
      color: "tech-blue"
    }
  ];

  const stats = [
    { number: "50+", label: "Instalaciones Realizadas" },
    { number: "5+", label: "Años de Experiencia" },
    { number: "100%", label: "Satisfacción Cliente" },
    { number: "24/7", label: "Soporte Técnico" }
  ];

  return (
    <section id="contacto" className="py-20 bg-gradient-to-br from-neutral-light to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-dark mb-4">
            Hablemos de Su Proyecto
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            ¿Listo para dar el siguiente paso hacia la sostenibilidad energética y la innovación tecnológica?
            Contáctenos para una consulta personalizada.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="bg-white rounded-2xl p-8 shadow-lg">
            <CardContent className="p-0">
              <h3 className="text-2xl font-bold text-neutral-dark mb-6">Envíanos un Mensaje</h3>

              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="nombre">Nombre *</Label>
                    <Input
                      id="nombre"
                      placeholder="Su nombre completo"
                      className="rounded-xl"
                      {...form.register("nombre")}
                    />
                    {form.formState.errors.nombre && (
                      <p className="text-sm text-red-500 mt-1">
                        {form.formState.errors.nombre.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="su@email.com"
                      className="rounded-xl"
                      {...form.register("email")}
                    />
                    {form.formState.errors.email && (
                      <p className="text-sm text-red-500 mt-1">
                        {form.formState.errors.email.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="telefono">Teléfono</Label>
                    <Input
                      id="telefono"
                      type="tel"
                      placeholder="+34 123 456 789"
                      className="rounded-xl"
                      {...form.register("telefono")}
                    />
                  </div>
                  <div>
                    <Label htmlFor="servicio">Servicio de Interés</Label>
                    <Select onValueChange={(value) => form.setValue("servicio", value)}>
                      <SelectTrigger className="rounded-xl">
                        <SelectValue placeholder="Seleccione un servicio" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="energia-solar">Paneles Solares Fotovoltaicos</SelectItem>
                        <SelectItem value="solar-termica">Solar Térmica (Piscinas/ACS)</SelectItem>
                        <SelectItem value="almacenamiento">Sistemas de Almacenamiento</SelectItem>
                        <SelectItem value="geotermica">Geotermia</SelectItem>
                        <SelectItem value="monitorizacion">Monitorización Inteligente</SelectItem>
                        <SelectItem value="infraestructura-it">Servicios IT y Telecomunicaciones</SelectItem>
                        <SelectItem value="mantenimiento">Mantenimiento</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="mensaje">Mensaje *</Label>
                  <Textarea
                    id="mensaje"
                    rows={5}
                    placeholder="Cuéntenos sobre su proyecto o consulta..."
                    className="rounded-xl resize-none"
                    {...form.register("mensaje")}
                  />
                  {form.formState.errors.mensaje && (
                    <p className="text-sm text-red-500 mt-1">
                      {form.formState.errors.mensaje.message}
                    </p>
                  )}
                </div>

                <div className="flex items-start space-x-3">
                  <Checkbox
                    id="privacidad"
                    checked={privacyAccepted}
                    onCheckedChange={(checked) => setPrivacyAccepted(checked as boolean)}
                  />
                  <Label htmlFor="privacidad" className="text-sm text-gray-600 leading-relaxed">
                    Acepto la{" "}
                    <a href="#" className="text-energy-green hover:underline">
                      política de privacidad
                    </a>{" "}
                    y el tratamiento de mis datos personales. *
                  </Label>
                </div>

                <Button
                  type="submit"
                  disabled={contactMutation.isPending}
                  className="w-full bg-gradient-to-r from-energy-green to-tech-blue text-white font-semibold py-4 px-8 rounded-xl hover:shadow-lg transition-all duration-200 transform hover:-translate-y-1"
                >
                  {contactMutation.isPending ? (
                    "Enviando..."
                  ) : (
                    <>
                      <span>Enviar Mensaje</span>
                      <Send className="ml-2 h-5 w-5" />
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            <Card className="bg-white rounded-2xl p-8 shadow-lg">
              <CardContent className="p-0">
                <h3 className="text-2xl font-bold text-neutral-dark mb-6">Información de Contacto</h3>

                <div className="space-y-6">
                  {contactInfo.map((info, index) => {
                    const Icon = info.icon;
                    return (
                      <div key={index} className="flex items-start">
                        <div className={`w-12 h-12 bg-${info.color}/10 rounded-xl flex items-center justify-center mr-4 flex-shrink-0`}>
                          <Icon className={`h-6 w-6 text-${info.color}`} />
                        </div>
                        <div>
                          <h4 className="font-semibold text-neutral-dark mb-1">{info.title}</h4>
                          <p className="text-gray-600 whitespace-pre-line">{info.content}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="bg-gradient-to-br from-energy-green to-tech-blue rounded-2xl p-8 text-white">
              <CardContent className="p-0">
                <h3 className="text-2xl font-bold mb-6">¿Por Qué Elegirnos?</h3>

                <div className="grid grid-cols-2 gap-6">
                  {stats.map((stat, index) => (
                    <div key={index} className="text-center">
                      <div className="text-3xl font-bold mb-2">{stat.number}</div>
                      <div className="text-sm opacity-90">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
