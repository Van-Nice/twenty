# SDR Firm Module

AI-powered SDR workflows integrated into Twenty CRM.

## Overview

This module provides Human-in-the-Loop (HITL) interfaces for managing AI-generated outbound sales workflows, including:

- **ICP Management**: Define ideal customer profiles
- **Prospecting**: AI-powered research with real-time streaming
- **Approval Queue**: Review and approve AI-generated emails
- **Sequence Decisions**: Approve multi-channel outreach sequences
- **Activity Monitoring**: Track agent actions and tool calls

## Architecture

### Integration with API Gateway

This module communicates with the SDR Firm API Gateway (NestJS + Mastra) running on port 8080:

```
Twenty CRM (Port 3000)
└── src/modules/sdr-firm/
    └── hooks/useApiGateway.ts
        │
        │ HTTP/SSE with JWT
        ↓
API Gateway (Port 8080)
└── NestJS + Mastra
    ├── Agents (Research, Copy, Sequencer)
    ├── Workflows
    └── MCP Tools
```

### Authentication

Uses Twenty's existing authentication:
- JWT from `localStorage.getItem('accessToken')`
- Automatically included in all API Gateway requests
- Workspace isolation via JWT claims

## Directory Structure

```
src/modules/sdr-firm/
├── components/
│   ├── icp/                  # ICP components
│   ├── prospecting/          # Prospecting components
│   ├── messaging/            # Email components
│   ├── sequence/             # Sequence components
│   ├── activity/             # Activity log components
│   └── SdrNavigationSection.tsx
├── hooks/
│   └── useApiGateway.ts      # API client hook
├── pages/
│   ├── IcpListPage.tsx
│   ├── ProspectingPage.tsx
│   ├── ApprovalQueuePage.tsx
│   ├── SequenceDecisionsPage.tsx
│   └── ActivityPage.tsx
├── types/
│   ├── icp.types.ts
│   ├── prospecting.types.ts
│   ├── messaging.types.ts
│   ├── sequence.types.ts
│   └── activity.types.ts
├── constants/
│   └── Routes.ts
└── index.ts
```

## Current Status

### ✅ Implemented (Foundation)
- [x] Directory structure
- [x] TypeScript types (5 files)
- [x] API Gateway hook (`useApiGateway`)
- [x] Route configuration (AppPath enum)
- [x] Routes added to router
- [x] Navigation section in sidebar
- [x] 5 placeholder pages

### 🎯 Next Steps (Week 2)
- [ ] ICP List Page with data fetching
- [ ] ICP Card component
- [ ] ICP Form Modal (create/edit)
- [ ] Prospecting Job List
- [ ] Research Stream Viewer (SSE)

### 📋 Future (Week 3-5)
- [ ] Email Approval Queue
- [ ] Email Draft Card
- [ ] Sequence Decision components
- [ ] Activity Timeline
- [ ] Real-time notifications

## Usage

### API Client

```typescript
import { useApiGateway } from '@/modules/sdr-firm';

const MyComponent = () => {
  const api = useApiGateway();

  // List ICPs
  const { data } = useQuery({
    queryKey: ['icps'],
    queryFn: () => api.icps.list(),
  });

  // Create ICP
  const createMutation = useMutation({
    mutationFn: (data) => api.icps.create(data),
  });
};
```

### Navigation

Users can access SDR features via the sidebar:
- ICPs
- Prospecting
- Approval Queue
- Sequences
- Activity

## Environment Variables

Add to `packages/twenty-front/.env.development`:

```bash
REACT_APP_API_GATEWAY_URL=http://localhost:8080
REACT_APP_ENABLE_SDR_MODULE=true
```

## Testing

### Start Both Services

```bash
# Terminal 1: Twenty CRM
cd /Users/wilson/projects/twenty
yarn start:dev
# http://localhost:3000

# Terminal 2: API Gateway
cd /Users/wilson/projects/sdr-firm
npx nx serve api-gateway
# http://localhost:8080
```

### Access

1. Login to Twenty: http://localhost:3000
2. Navigate to "SDR Firm" section in sidebar
3. Click "ICPs" to view ICP List Page

## Development Guidelines

### Component Style
- Use Twenty's UI components from `twenty-ui`
- Follow Twenty's naming conventions (PascalCase for files)
- Use React Query for data fetching
- Implement optimistic updates where appropriate

### State Management
- Use React Query for server state
- Use Recoil for local UI state (if needed)
- Avoid duplicating Twenty's existing state

### Error Handling
- Show user-friendly error messages
- Use Twenty's toast notification system
- Log errors to console for debugging

## Documentation

**Full Implementation Guide**: `/Users/wilson/projects/sdr-firm/documentation/implementation/06-twenty-ui-integration/`

- [README.md](../../../../sdr-firm/documentation/implementation/06-twenty-ui-integration/README.md) - Architecture & overview
- [COMPONENT_PATTERNS.md](../../../../sdr-firm/documentation/implementation/06-twenty-ui-integration/COMPONENT_PATTERNS.md) - Detailed code examples
- [IMPLEMENTATION_CHECKLIST.md](../../../../sdr-firm/documentation/implementation/06-twenty-ui-integration/IMPLEMENTATION_CHECKLIST.md) - Step-by-step checklist

---

**Created**: Phase 06 - UI Integration
**Status**: Foundation complete, features in progress
**Next**: Build ICP management components (Week 2)

