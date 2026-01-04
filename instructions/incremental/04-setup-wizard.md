# Milestone 4: Setup Wizard

Build the hands-on integration assistant for payment method configuration.

## Objectives

- [ ] Create setup dashboard showing all workflows
- [ ] Build pre-setup overview with requirements
- [ ] Implement step-by-step wizard flow
- [ ] Handle different step types (info, external, verification)
- [ ] Show setup completion screen
- [ ] Write tests for setup flows

## User Flows

1. **Start Setup**: From Advisor → Overview → Steps → Complete
2. **Resume Setup**: Dashboard → In-Progress → Continue from last step
3. **Add Another**: Dashboard → Available Methods → Start new
4. **Troubleshoot**: Error state → Retry or Contact Support

## Components to Build

### 1. SetupDashboard

Overview of all setup workflows.

**Elements:**
- Tabs: "In Progress", "Completed", "Available"
- Setup cards showing:
  - Method name and icon
  - Status badge (Not Started, In Progress, Completed, Failed)
  - Progress indicator (e.g., "Step 2 of 5")
  - Last updated timestamp
  - "Continue" or "View" button
- Empty state if no setups

### 2. SetupOverview

Pre-start screen showing what's needed.

**Elements:**
- Method name and description
- Estimated time to complete
- Requirements checklist with status
- "Start Setup" button (enabled when requirements met)
- "Go Back" link

### 3. SetupStep

Generic step component for all step types.

**Layout:**
- Progress bar at top
- Step title and description
- Main content (varies by type)
- Help text/tips
- Back/Next buttons
- "Save & Exit" option

**Step Types:**

1. **Info Collection** — Form fields for API keys, credentials
2. **External Action** — OAuth button, redirect to external site
3. **Verification** — Waiting state for email/SMS/KYC
4. **Configuration** — Preferences, currencies, settings
5. **Test & Confirm** — Run test transaction

### 4. ExternalAuthStep

For OAuth and external service connections.

**Elements:**
- External service logo
- Explanation of what happens
- "Connect to [Service]" button
- Loading state during redirect
- Success/failure message

### 5. VerificationWaitingStep

For pending verifications.

**Elements:**
- Spinning/pending indicator
- "We're verifying your information"
- Estimated wait time
- "Check Status" button
- Cancel/support options

### 6. SetupComplete

Celebration screen after successful setup.

**Elements:**
- Success animation/illustration
- "Setup Complete!" headline
- Summary of what was configured
- "Test Your Connection" button
- "Go to Transactions" button
- "Add Another Method" link

## Sample Data

Use the provided sample data from `sections/setup-wizard/sample-data.json`:

- `methodConfigs` — Setup configurations per payment method
- `activeWorkflows` — In-progress setups
- `completedWorkflows` — Finished setups

## TypeScript Types

Import types from `sections/setup-wizard/types.ts`:

```tsx
import type { 
  SetupStatus,
  SetupStep,
  MethodSetupConfig,
  SetupWorkflow 
} from './types';
```

## Implementation Notes

### Workflow State Management

```tsx
interface WizardState {
  workflow: SetupWorkflow;
  currentStepIndex: number;
  stepData: Record<string, unknown>;
  isSaving: boolean;
}
```

### Step Navigation

```tsx
const handleNext = async () => {
  // Validate current step
  if (!validateStep(currentStep, stepData)) return;
  
  // Save step data
  await saveStepData(workflow.id, currentStep.id, stepData);
  
  // Move to next step
  if (currentStepIndex < totalSteps - 1) {
    setCurrentStepIndex(currentStepIndex + 1);
  } else {
    completeSetup();
  }
};
```

### External Auth Flow

For OAuth integrations:
1. Open popup window or redirect
2. Handle callback with auth code
3. Exchange for access token (backend)
4. Update workflow with success/failure

### Credential Storage

**Important**: Never store raw credentials in the frontend. Send to backend for encrypted storage.

## Tests to Write

See `sections/setup-wizard/tests.md` for detailed test specifications.

**Key test scenarios:**
1. Dashboard shows correct workflow states
2. Requirements check blocks start until ready
3. Step progression works correctly
4. Form validation on info steps
5. External auth flow handles success/failure
6. Verification waiting shows correct states
7. Completion screen displays correctly

## Verification

- [ ] Dashboard displays all workflow states
- [ ] Overview shows requirements correctly
- [ ] Steps progress in order
- [ ] Form fields validate properly
- [ ] Save & Exit preserves progress
- [ ] Resume works from correct step
- [ ] Completion shows success
- [ ] Tests pass

## Next Milestone

→ [05-transaction-manager.md](./05-transaction-manager.md) — Build the transaction hub
