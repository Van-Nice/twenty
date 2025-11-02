import axios, { type AxiosInstance } from 'axios';

const API_GATEWAY_URL =
  process.env.REACT_APP_API_GATEWAY_URL || 'http://localhost:8080';

export const useApiGateway = () => {
  const accessToken =
    localStorage.getItem('accessToken') ||
    sessionStorage.getItem('accessToken');

  const client: AxiosInstance = axios.create({
    baseURL: `${API_GATEWAY_URL}/api`,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
  });

  return {
    // ICP endpoints
    icps: {
      list: (params?: any) => client.get('/icps', { params }),
      get: (id: string) => client.get(`/icps/${id}`),
      create: (data: any) => client.post('/icps', data),
      update: (id: string, data: any) => client.patch(`/icps/${id}`, data),
      delete: (id: string) => client.delete(`/icps/${id}`),
    },

    // Prospecting endpoints
    prospecting: {
      createJob: (data: any) => client.post('/prospecting/jobs', data),
      listJobs: (params?: any) => client.get('/prospecting/jobs', { params }),
      getJob: (id: string) => client.get(`/prospecting/jobs/${id}`),
      updateJob: (id: string, data: any) =>
        client.patch(`/prospecting/jobs/${id}`, data),
      getBrief: (id: string) => client.get(`/prospecting/briefs/${id}`),
    },

    // Messaging endpoints
    messaging: {
      generateDrafts: (data: any) => client.post('/messaging/generate', data),
      listDrafts: (params?: any) => client.get('/messaging/drafts', { params }),
      approveDraft: (id: string, data: any) =>
        client.post(`/messaging/approve/${id}`, data),
      sendDraft: (id: string, data: any) =>
        client.post(`/messaging/send/${id}`, data),
    },

    // Sequence endpoints
    sequences: {
      computeNextStep: (data: any) => client.post('/sequences/next-step', data),
      listDecisions: (params?: any) =>
        client.get('/sequences/decisions', { params }),
      approveDecision: (id: string, data: any) =>
        client.post(`/sequences/approve/${id}`, data),
      executeDecision: (id: string, data: any) =>
        client.post(`/sequences/execute/${id}`, data),
    },

    // Activity endpoints
    activity: {
      list: (params?: any) => client.get('/activity', { params }),
      byAgent: (agentName: string, params?: any) =>
        client.get(`/activity/${agentName}`, { params }),
    },
  };
};
