export interface AgentActivityLog {
  id: string;
  workspaceId: string;
  agentName: string;
  actionType: string;
  entityType?: string;
  entityId?: string;
  inputData?: Record<string, any>;
  outputData?: Record<string, any>;
  toolCallsUsed?: string[];
  durationMs?: number;
  errorMessage?: string;
  traceId?: string;
  createdAt: string;
}

export interface ListActivityLogsQuery {
  limit?: number;
  page?: number;
  agentName?: string;
  actionType?: string;
  entityType?: string;
  entityId?: string;
}
