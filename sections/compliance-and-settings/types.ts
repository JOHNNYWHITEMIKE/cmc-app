/**
 * Compliance & Settings Section Types
 * 
 * TypeScript interfaces for compliance, security, team, and settings management.
 */

// ============================================================
// Compliance Types
// ============================================================

export type ComplianceStatus = 'compliant' | 'action-needed' | 'pending' | 'expired';
export type DocumentStatus = 'pending' | 'verified' | 'rejected' | 'expired';

export interface ComplianceRequirement {
  id: string;
  title: string;
  description: string;
  category: 'identity' | 'business' | 'tax' | 'regulatory';
  isRequired: boolean;
  status: DocumentStatus;
  deadline?: string;
  documentId?: string;
  helpText?: string;
}

export interface ComplianceDocument {
  id: string;
  type: string;
  fileName: string;
  uploadedAt: string;
  status: DocumentStatus;
  expiresAt?: string;
  rejectionReason?: string;
}

export interface MethodCompliance {
  paymentMethodId: string;
  paymentMethodName: string;
  status: ComplianceStatus;
  requirements: ComplianceRequirement[];
  completedCount: number;
  totalCount: number;
}

export interface ComplianceOverview {
  overallStatus: ComplianceStatus;
  actionItemsCount: number;
  pendingVerifications: number;
  upcomingDeadlines: { requirement: string; deadline: string }[];
  methodCompliance: MethodCompliance[];
}

// ============================================================
// Security Types
// ============================================================

export interface TwoFactorSettings {
  isEnabled: boolean;
  method: 'authenticator' | 'sms' | 'email';
  backupCodesRemaining: number;
  lastUpdated: string;
}

export interface ActiveSession {
  id: string;
  device: string;
  browser: string;
  location: string;
  ipAddress: string;
  lastActive: string;
  isCurrent: boolean;
}

export interface ApiKey {
  id: string;
  name: string;
  prefix: string;
  createdAt: string;
  lastUsedAt?: string;
  expiresAt?: string;
  scopes: string[];
}

export interface SecurityEvent {
  id: string;
  type: 'login' | 'logout' | 'password_change' | '2fa_enabled' | '2fa_disabled' | 'api_key_created' | 'suspicious_activity';
  description: string;
  ipAddress: string;
  location: string;
  timestamp: string;
}

export interface SecuritySettings {
  twoFactor: TwoFactorSettings;
  sessions: ActiveSession[];
  apiKeys: ApiKey[];
  recentEvents: SecurityEvent[];
}

// ============================================================
// Team Types
// ============================================================

export type TeamRole = 'owner' | 'admin' | 'finance' | 'viewer';
export type InviteStatus = 'pending' | 'accepted' | 'expired';

export interface TeamMember {
  id: string;
  email: string;
  name?: string;
  avatarUrl?: string;
  role: TeamRole;
  status: 'active' | 'pending' | 'suspended';
  joinedAt: string;
  lastActiveAt?: string;
}

export interface TeamInvite {
  id: string;
  email: string;
  role: TeamRole;
  status: InviteStatus;
  invitedBy: string;
  invitedAt: string;
  expiresAt: string;
}

export interface TeamActivityLog {
  id: string;
  memberId: string;
  memberName: string;
  action: string;
  details?: string;
  timestamp: string;
}

// ============================================================
// Webhook Types
// ============================================================

export type WebhookEventType = 
  | 'transaction.completed'
  | 'transaction.failed'
  | 'transaction.disputed'
  | 'refund.created'
  | 'method.connected'
  | 'method.disconnected'
  | 'compliance.action_needed';

export type WebhookStatus = 'active' | 'paused' | 'failing';

export interface WebhookEndpoint {
  id: string;
  url: string;
  description?: string;
  events: WebhookEventType[];
  status: WebhookStatus;
  secret: string;
  createdAt: string;
  lastTriggeredAt?: string;
  successRate: number;
}

export interface WebhookDelivery {
  id: string;
  endpointId: string;
  event: WebhookEventType;
  status: 'success' | 'failed' | 'pending';
  statusCode?: number;
  responseTime?: number;
  timestamp: string;
  payload?: string;
  error?: string;
}

// ============================================================
// Notification Types
// ============================================================

export type NotificationChannel = 'email' | 'push' | 'sms';
export type NotificationFrequency = 'realtime' | 'daily' | 'weekly' | 'off';

export interface NotificationCategory {
  id: string;
  name: string;
  description: string;
  channels: {
    email: boolean;
    push: boolean;
    sms: boolean;
  };
  frequency: NotificationFrequency;
}

export interface QuietHours {
  enabled: boolean;
  startTime: string;
  endTime: string;
  timezone: string;
}

export interface NotificationSettings {
  categories: NotificationCategory[];
  quietHours: QuietHours;
  emailDigestTime?: string;
}

// ============================================================
// Account Settings Types
// ============================================================

export interface AccountSettings {
  businessName: string;
  businessEmail: string;
  timezone: string;
  currency: string;
  language: string;
  dateFormat: string;
}

// ============================================================
// Component Props Types
// ============================================================

export interface ComplianceDashboardProps {
  overview: ComplianceOverview;
  documents: ComplianceDocument[];
  onUploadDocument: (requirementId: string, file: File) => void;
  onViewRequirement: (requirementId: string) => void;
}

export interface SecuritySettingsProps {
  settings: SecuritySettings;
  onToggle2FA: (enabled: boolean) => void;
  onRevokeSession: (sessionId: string) => void;
  onCreateApiKey: (name: string, scopes: string[]) => void;
  onRevokeApiKey: (keyId: string) => void;
}

export interface TeamManagementProps {
  members: TeamMember[];
  invites: TeamInvite[];
  activityLog: TeamActivityLog[];
  onInviteMember: (email: string, role: TeamRole) => void;
  onChangeRole: (memberId: string, role: TeamRole) => void;
  onRemoveMember: (memberId: string) => void;
  onResendInvite: (inviteId: string) => void;
  onCancelInvite: (inviteId: string) => void;
}

export interface WebhookConfigProps {
  endpoints: WebhookEndpoint[];
  deliveries: WebhookDelivery[];
  onCreateEndpoint: (url: string, events: WebhookEventType[]) => void;
  onDeleteEndpoint: (endpointId: string) => void;
  onTestEndpoint: (endpointId: string) => void;
  onToggleEndpoint: (endpointId: string, active: boolean) => void;
}

export interface NotificationSettingsProps {
  settings: NotificationSettings;
  onUpdateCategory: (categoryId: string, updates: Partial<NotificationCategory>) => void;
  onUpdateQuietHours: (quietHours: QuietHours) => void;
}
