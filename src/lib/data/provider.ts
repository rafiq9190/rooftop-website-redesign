import "server-only";
import * as local from "@/content/site";
import type { Faq, Problem, Project, Service, ServiceArea } from "./types";

/**
 * Data provider interface. Components only talk to this module.
 * Today it reads local content; WEB-01-T10 adds a WordPress REST implementation
 * (CPTs: service, service_area, project, faq) selected by CONTENT_SOURCE=wordpress.
 */
export interface ContentProvider {
  getServices(): Promise<Service[]>;
  getService(slug: string): Promise<Service | undefined>;
  getServiceAreas(): Promise<ServiceArea[]>;
  getServiceArea(slug: string): Promise<ServiceArea | undefined>;
  getProjects(): Promise<Project[]>;
  getFaqs(): Promise<Faq[]>;
  getProblems(): Promise<Problem[]>;
}

const localProvider: ContentProvider = {
  async getServices() { return local.services; },
  async getService(slug) { return local.services.find((s) => s.slug === slug); },
  async getServiceAreas() { return local.serviceAreas; },
  async getServiceArea(slug) { return local.serviceAreas.find((a) => a.slug === slug); },
  async getProjects() { return local.projects; },
  async getFaqs() { return local.faqs; },
  async getProblems() { return local.problems; },
};

export function getProvider(): ContentProvider {
  // if (process.env.CONTENT_SOURCE === "wordpress") return wordpressProvider; // WEB-01-T10
  return localProvider;
}
