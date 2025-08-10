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
        title: "Instalación Solar Industrial",
        description: "Sistema de 500kW para reducción del 80% en costos energéticos de complejo industrial.",
        category: "energia-solar",
        location: "Barcelona, España",
        imageUrl: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        title: "Red Inteligente Municipal",
        description: "Implementación de sistema de monitoreo y control automatizado para distribución eléctrica municipal.",
        category: "smart-grid",
        location: "Valencia, España",
        imageUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        title: "Parque Eólico Andalucía",
        description: "Desarrollo de parque eólico de 15 MW con tecnología de última generación y monitoreo remoto.",
        category: "energia-eolica",
        location: "Sevilla, España",
        imageUrl: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        title: "Centro de Datos Sostenible",
        description: "Diseño e implementación de data center con 95% de eficiencia energética usando fuentes renovables.",
        category: "infraestructura-it",
        location: "Madrid, España",
        imageUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        title: "Comunidad Solar Residencial",
        description: "Instalación solar comunitaria para 50 viviendas con sistema de autoconsumo compartido.",
        category: "solar-residencial",
        location: "Bilbao, España",
        imageUrl: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        title: "Automatización Industrial",
        description: "Sistema de automatización completa para planta manufacturera con IoT y monitoreo en tiempo real.",
        category: "automatizacion",
        location: "Zaragoza, España",
        imageUrl: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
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
