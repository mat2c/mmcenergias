import { type Project, type InsertProject, type ContactMessage, type InsertContactMessage } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Projects
  getProjects(): Promise<Project[]>;
  getProject(id: string): Promise<Project | undefined>;
  createProject(project: InsertProject): Promise<Project>;
  
  // Contact Messages
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
  getContactMessages(): Promise<ContactMessage[]>;
}

export class MemStorage implements IStorage {
  private projects: Map<string, Project>;
  private contactMessages: Map<string, ContactMessage>;

  constructor() {
    this.projects = new Map();
    this.contactMessages = new Map();
    this.initializeProjects();
  }

  private initializeProjects() {
    const sampleProjects: Project[] = [
      {
        id: randomUUID(),
        title: "Instalación Solar Residencial 6kW",
        description: "Sistema fotovoltaico de 6kW para vivienda unifamiliar con 20 paneles solares monocristalinos. Reducción del 85% en la factura eléctrica y retorno de inversión en 6 años.",
        category: "energia-solar",
        location: "Alcoy, Alicante",
        imageUrl: "@assets/IMG_20191108_185919699_1754856850192.jpg",
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        title: "Sistema de Almacenamiento con Baterías",
        description: "Instalación de sistema de baterías de litio de 10kWh para autoconsumo nocturno. Incluye inversor híbrido y sistema de gestión inteligente de energía.",
        category: "almacenamiento",
        location: "Valencia, España",
        imageUrl: "@assets/2015-08-22 20.01.45_1754857016184.jpg",
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        title: "Solar Térmica para Piscina",
        description: "Sistema de calentamiento solar para piscina de 40m² con colectores solares térmicos. Mantiene temperatura ideal durante 8 meses al año sin costos adicionales.",
        category: "solar-termica",
        location: "Alicante, España",
        imageUrl: "@assets/2014-11-16 11.43.36_1754856952309.jpg",
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        title: "Sistema Geotérmico de Refrigeración",
        description: "Instalación de sistema geotérmico con intercambiador de calor subterráneo para climatización eficiente. Reduce costos de refrigeración en un 70%.",
        category: "geotermica",
        location: "Xàtiva, Valencia",
        imageUrl: "@assets/IMG_20160820_124506080_HDR_1754857084439.jpg",
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        title: "Instalación Solar + Calefacción",
        description: "Sistema combinado de paneles solares fotovoltaicos de 8kW y aerotermia para calefacción de vivienda de 150m². Solución integral de energía renovable.",
        category: "sistema-combinado",
        location: "Ontinyent, Valencia",
        imageUrl: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        title: "Sistema de Monitorización de Red Eléctrica",
        description: "Implementación de sistema de monitorización 24/7 para infraestructura de red eléctrica. Incluye gestión de incidencias y soporte técnico especializado.",
        category: "infraestructura-it",
        location: "Cocentaina, Alicante",
        imageUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        createdAt: new Date(),
      },
    ];

    sampleProjects.forEach(project => {
      this.projects.set(project.id, project);
    });
  }

  async getProjects(): Promise<Project[]> {
    return Array.from(this.projects.values()).sort((a, b) => 
      b.createdAt!.getTime() - a.createdAt!.getTime()
    );
  }

  async getProject(id: string): Promise<Project | undefined> {
    return this.projects.get(id);
  }

  async createProject(insertProject: InsertProject): Promise<Project> {
    const id = randomUUID();
    const project: Project = {
      ...insertProject,
      id,
      createdAt: new Date(),
    };
    this.projects.set(id, project);
    return project;
  }

  async createContactMessage(insertMessage: InsertContactMessage): Promise<ContactMessage> {
    const id = randomUUID();
    const message: ContactMessage = {
      ...insertMessage,
      id,
      createdAt: new Date(),
    };
    this.contactMessages.set(id, message);
    return message;
  }

  async getContactMessages(): Promise<ContactMessage[]> {
    return Array.from(this.contactMessages.values()).sort((a, b) => 
      b.createdAt!.getTime() - a.createdAt!.getTime()
    );
  }
}

export const storage = new MemStorage();
