export interface ProspectingJob {
  id: string;
  workspaceId: string;
  icpId?: string;
  targetCount?: number;
  completedCount: number;
  status: 'pending' | 'running' | 'completed' | 'failed';
  metadata?: Record<string, any>;
  errorMessage?: string;
  createdById?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ResearchBrief {
  id: string;
  workspaceId: string;
  prospectingJobId?: string;
  companyName: string;
  companyDomain?: string;
  contactName?: string;
  contactEmail?: string;
  contactLinkedin?: string;
  firmographics?: Record<string, any>;
  technographics?: Record<string, any>;
  signals?: Record<string, any>;
  personaFitScore?: number;
  researchSummary?: string;
  toolCallsLog?: Record<string, any>;
  createdAt: string;
  updatedAt: string;
}

export interface CreateProspectingJobInput {
  icpId?: string;
  targetCount?: number;
  metadata?: Record<string, any>;
}

export interface StreamResearchInput {
  jobId: string;
  prospectId: string;
  icpId?: string;
  companyName: string;
  companyDomain?: string;
  contactName?: string;
  contactEmail?: string;
}
