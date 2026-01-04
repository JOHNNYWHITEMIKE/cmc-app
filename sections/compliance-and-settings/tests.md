# Compliance & Settings — Test Instructions

Write tests to verify the Compliance & Settings section works correctly.

---

## User Flow Tests

### Test: Compliance Dashboard
**Given** user has connected payment methods  
**When** they visit Compliance  
**Then** see:
- Overall compliance status
- Per-method compliance cards
- Action items with deadlines
- Uploaded documents

### Test: Enable 2FA
**Given** 2FA is disabled  
**When** user enables 2FA  
**Then**:
- QR code displays
- User enters verification code
- 2FA becomes active
- Backup codes provided

### Test: Invite Team Member
**Given** user is admin  
**When** they invite "alice@example.com" as "Viewer"  
**Then**:
- Invitation email sent
- Pending member appears in list
- Can cancel invitation

---

## Component Tests

### Test: ComplianceDashboard Render
**Given** compliance data  
**Then** display:
- Status badge (Compliant/Action Needed)
- Method cards with progress bars
- Action items prioritized by deadline

### Test: Document Upload
**Given** a requirement needing document  
**When** user uploads file  
**Then**:
- File uploads successfully
- Status changes to "Pending Review"
- Progress updates

### Test: Security Settings Render
**Then** show:
- 2FA toggle with status
- Active sessions list
- API keys table
- Security event log

### Test: Session Revocation
**Given** an active session  
**When** user clicks "Revoke"  
**Then**:
- Confirmation dialog appears
- Session removed from list
- That device is logged out

### Test: API Key Creation
**When** user creates new API key  
**Then**:
- Secret displayed (once)
- Key appears in table
- Last used shows "Never"

### Test: Team Management Table
**Then** show:
- Member name and email
- Role badge
- Last active date
- Action dropdown

### Test: Role Change Confirmation
**Given** changing member from Admin to Viewer  
**Then**:
- Confirmation dialog appears
- Explains permission changes
- Requires explicit confirmation

### Test: Webhook Config
**Then** show:
- Endpoints list
- Add endpoint button
- Event type options
- Test button per endpoint

### Test: Webhook Test
**When** user tests an endpoint  
**Then**:
- Loading state shows
- Result displays (success/failure)
- Response details visible

---

## Edge Cases

### Test: No Team Plan
**Given** user on individual plan  
**When** viewing Team section  
**Then** show upgrade prompt

### Test: Document Expired
**Given** a document expires in 7 days  
**Then** show warning badge and notification

### Test: Last Admin
**Given** user is only admin  
**When** trying to demote self  
**Then** prevent action with explanation

### Test: Webhook Failure
**Given** webhook endpoint returns 500  
**Then** show:
- Error status
- Retry button
- Failure details

---

## Validation Tests

### Test: Email Validation
**Given** invalid email in invite  
**Then** show error, prevent submission

### Test: Webhook URL Validation
**Given** non-HTTPS URL  
**Then** show security warning (or prevent)

### Test: API Key Name Required
**Given** empty name for API key  
**Then** show error, prevent creation

---

## Accessibility Tests

### Test: Form Labels
- All settings have clear labels
- Help text available for complex options

### Test: Toggle Announcements
- Screen reader announces toggle state changes
- Security actions have confirmation

---

## Sample Test Data

```tsx
import sampleData from './sample-data.json';
const { complianceOverview, securitySettings, teamMembers, webhooks } = sampleData;
```
