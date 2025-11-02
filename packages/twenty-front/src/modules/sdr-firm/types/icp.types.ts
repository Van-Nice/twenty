export interface Geography {
  countries?: string[];
  regions?: string[];
  cities?: string[];
  excludeCountries?: string[];
}

export interface TechStack {
  required: string[];
  preferred?: string[];
  excluded?: string[];
}

export interface PersonaFitCriteria {
  titles: string[];
  seniority?: string[];
  departments?: string[];
  keywords?: string[];
}

export interface Icp {
  id: string;
  workspaceId: string;
  name: string;
  description?: string;
  industry?: string;
  companySize?: string;
  revenue?: string;
  geography?: Geography;
  techStack?: TechStack;
  personaFitCriteria?: PersonaFitCriteria;
  isActive: boolean;
  createdById?: string;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string;
}

export interface CreateIcpInput {
  name: string;
  description?: string;
  industry?: string;
  companySize?: string;
  revenue?: string;
  geography?: Geography;
  techStack?: TechStack;
  personaFitCriteria?: PersonaFitCriteria;
  isActive?: boolean;
}

export interface UpdateIcpInput {
  name?: string;
  description?: string;
  industry?: string;
  companySize?: string;
  revenue?: string;
  geography?: Geography;
  techStack?: TechStack;
  personaFitCriteria?: PersonaFitCriteria;
  isActive?: boolean;
}

export interface ListIcpQuery {
  limit?: number;
  page?: number;
  isActive?: boolean;
  industry?: string;
}
