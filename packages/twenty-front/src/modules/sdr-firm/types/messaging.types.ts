export interface EmailDraft {
  id: string;
  workspaceId: string;
  researchBriefId: string;
  variantNumber: number;
  subject: string;
  body: string;
  tone: 'professional' | 'casual' | 'enthusiastic' | 'formal';
  confidenceScore?: number;
  status: 'draft' | 'approved' | 'sent';
  approvedById?: string;
  approvedAt?: string;
  sentAt?: string;
  metadata?: Record<string, any>;
  createdAt: string;
  updatedAt: string;
}

export interface GenerateEmailDraftInput {
  prospectId: string;
  researchBriefId: string;
  variantCount?: number;
  tone?: 'professional' | 'casual' | 'enthusiastic' | 'formal';
  includeResearch?: boolean;
  customInstructions?: string;
}

export interface ApproveEmailDraftInput {
  approvedById: string;
}

export interface SendEmailInput {
  sendAt?: string;
  trackOpens?: boolean;
}
