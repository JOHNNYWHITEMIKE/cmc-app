# Milestone 7: Compliance & Settings

Build the configuration and governance center.

## Objectives

- [ ] Create compliance dashboard with status overview
- [ ] Build security settings panel (2FA, sessions, API keys)
- [ ] Implement team management with roles
- [ ] Add webhook configuration
- [ ] Create notification preferences
- [ ] Write tests for settings flows

## User Flows

1. **View Compliance**: Dashboard → See status → Complete requirements
2. **Manage Security**: Settings → Enable 2FA → View sessions
3. **Manage Team**: Settings → Invite member → Assign role
4. **Configure Webhooks**: Settings → Add endpoint → Test delivery
5. **Set Notifications**: Settings → Choose channels → Set frequency

## Components to Build

### 1. ComplianceDashboard

Overview of compliance status.

**Elements:**
- Overall status card (Compliant, Action Needed, Pending)
- Per-method compliance cards with progress
- Action items list with deadlines
- Document center (uploaded, pending)

### 2. ComplianceChecklist

Detailed requirements with upload.

**Elements:**
- Expandable requirement items
- Status badges per item
- Drag-and-drop document upload
- Progress bar
- Help text for each requirement

### 3. SecuritySettingsPanel

Account security configuration.

**Sections:**
- 2FA toggle with setup flow
- Active sessions list (device, location, last active)
- API keys table (create, revoke)
- Security event log

### 4. TeamManagement

Team member administration.

**Elements:**
- Member list table
- Invite modal with role selector
- Role badges (Admin, Viewer, Finance)
- Activity log per member
- Remove/demote confirmation

**Roles:**
- Admin: Full access
- Finance: Transactions, analytics, exports
- Viewer: Read-only access

### 5. WebhookConfig

Integration webhook management.

**Elements:**
- Endpoints list (URL, events, status)
- Add endpoint modal
- Event type checkboxes
- Secret key display
- Test button with response
- Delivery log (recent attempts)

### 6. NotificationSettingsPanel

Alert preferences.

**Categories:**
- Transaction alerts
- Dispute alerts
- Compliance reminders
- Marketing updates

**Options per category:**
- Channel toggles (email, push, SMS)
- Frequency selector (real-time, daily, weekly)
- Quiet hours configuration

## Sample Data

Use the provided sample data from `sections/compliance-and-settings/sample-data.json`:

- `complianceOverview` — Status and action items
- `securitySettings` — 2FA, sessions, API keys
- `teamMembers` — User list with roles
- `webhooks` — Configured endpoints
- `notificationSettings` — Current preferences

## TypeScript Types

Import types from `sections/compliance-and-settings/types.ts`:

```tsx
import type { 
  ComplianceOverview,
  SecuritySettings,
  TeamMember,
  Webhook,
  NotificationPreferences 
} from './types';
```

## Implementation Notes

### Tab Navigation

```tsx
type SettingsTab = 'compliance' | 'security' | 'team' | 'webhooks' | 'notifications';

const [activeTab, setActiveTab] = useState<SettingsTab>('compliance');
```

### 2FA Setup Flow

```tsx
const enable2FA = async () => {
  // 1. Generate secret and QR code
  const { secret, qrCode } = await generateTOTPSecret();
  
  // 2. Show QR code to user
  setSetupQR(qrCode);
  
  // 3. Verify user's code
  const isValid = verifyTOTPCode(secret, userCode);
  
  // 4. Save if valid
  if (isValid) {
    await saveTwoFactorSetting(true, secret);
  }
};
```

### File Upload

```tsx
const handleFileUpload = async (file: File, requirementId: string) => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('requirementId', requirementId);
  
  const result = await uploadDocument(formData);
  // Update UI with upload status
};
```

### Webhook Testing

```tsx
const testWebhook = async (endpointId: string) => {
  setTesting(true);
  try {
    const result = await sendTestWebhook(endpointId);
    setTestResult(result);
  } catch (error) {
    setTestResult({ success: false, error: error.message });
  }
  setTesting(false);
};
```

## Tests to Write

See `sections/compliance-and-settings/tests.md` for detailed test specifications.

**Key test scenarios:**
1. Compliance dashboard shows correct status
2. Document upload works and updates status
3. 2FA can be enabled/disabled
4. Sessions can be revoked
5. Team members can be invited/removed
6. Role changes require confirmation
7. Webhooks can be added/tested
8. Notification preferences save correctly

## Verification

- [ ] Compliance status displays correctly
- [ ] Document upload works
- [ ] 2FA setup flow works
- [ ] Sessions display with revoke option
- [ ] API keys can be created/revoked
- [ ] Team invites work
- [ ] Webhooks can be added and tested
- [ ] Notification settings save
- [ ] Tests pass

## Completion

🎉 **Congratulations!** You've completed all milestones for CMC.

### Next Steps

1. **Connect to Backend**: Wire up API calls to your backend
2. **Add Authentication**: Implement user auth with your chosen provider
3. **Set Up Database**: Persist data with your database
4. **Integrate Payments**: Connect actual payment provider APIs
5. **Deploy**: Launch to production!

### Ongoing

- Monitor error rates and user feedback
- Iterate on AI recommendation accuracy
- Add new payment method integrations
- Expand analytics capabilities
