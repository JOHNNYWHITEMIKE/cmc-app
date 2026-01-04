# Compliance & Settings

The configuration and governance center for managing compliance, security, team access, and preferences.

## Overview

Users manage their compliance obligations, update account settings, manage team access, and configure preferences for notifications and integrations.

## User Flows

### 1. View Compliance
- See overall compliance status
- View per-method requirements
- Upload required documents
- Track verification status

### 2. Manage Security
- Enable/disable 2FA
- View active sessions
- Manage API keys
- Review security log

### 3. Manage Team
- View team members
- Invite new members
- Assign/change roles
- Revoke access

### 4. Configure Webhooks
- Add webhook endpoints
- Select event types
- Test delivery
- View delivery logs

### 5. Set Notifications
- Choose notification channels
- Set frequency preferences
- Configure quiet hours

## Components

### ComplianceDashboard
Overview of compliance status with action items.

### SecuritySettingsPanel
2FA, sessions, API keys, and security events.

### TeamManagement
Member list with invite and role management.

### WebhookConfig
Endpoint management and testing.

### NotificationSettingsPanel
Channel and frequency preferences.

## Props

```tsx
// ComplianceDashboard
interface ComplianceDashboardProps {
  overview: ComplianceOverview;
  onUploadDocument: (requirementId: string, file: File) => void;
}

// SecuritySettingsPanel
interface SecuritySettingsPanelProps {
  settings: SecuritySettings;
  onEnable2FA: () => void;
  onRevokeSession: (sessionId: string) => void;
  onCreateApiKey: (name: string) => void;
  onRevokeApiKey: (keyId: string) => void;
}

// TeamManagement
interface TeamManagementProps {
  members: TeamMember[];
  onInvite: (email: string, role: Role) => void;
  onChangeRole: (memberId: string, role: Role) => void;
  onRemove: (memberId: string) => void;
}
```

## Roles

| Role | Permissions |
|------|-------------|
| Admin | Full access to all settings |
| Finance | Transactions, analytics, exports |
| Viewer | Read-only access |
