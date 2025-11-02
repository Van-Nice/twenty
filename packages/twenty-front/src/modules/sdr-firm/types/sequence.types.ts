export interface SequenceDecision {
  id: string;
  workspaceId: string;
  prospectId: string;
  researchBriefId: string;
  channel: 'email' | 'linkedin' | 'sms' | 'phone';
  timing?: string;
  requiresHumanApproval: boolean;
  confidenceScore?: number;
  decisionReasoning?: string;
  status: 'pending' | 'approved' | 'rejected' | 'executed';
  approvedById?: string;
  approvedAt?: string;
  executedById?: string;
  executedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ComputeNextStepInput {
  prospectId: string;
  researchBriefId: string;
  interactionHistory?: Array<{
    channel: string;
    timestamp: string;
    outcome: string;
  }>;
  prospectValue?: 'high' | 'medium' | 'low';
  autoExecute?: boolean;
  constraints?: {
    excludeChannels?: string[];
    preferredChannels?: string[];
    minTimeBetweenTouches?: number;
    maxTouchesPerDay?: number;
  };
}

export interface ApproveSequenceDecisionInput {
  approvedById: string;
}

export interface ExecuteSequenceDecisionInput {
  executedById: string;
  executeAt?: string;
}
