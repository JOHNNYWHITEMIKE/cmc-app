# Setup Wizard

The hands-on integration assistant for payment method configuration.

## Overview

For each recommended payment method, the wizard provides step-by-step guidance to set up and configure the integration—no coding required.

## User Flows

### 1. Start Setup from Recommendation
1. User clicks "Start Setup" on a recommended method
2. Sees overview with requirements checklist
3. Proceeds through each step
4. Completes setup and tests connection

### 2. Resume Incomplete Setup
1. User returns to Setup Wizard
2. Sees in-progress setups in dashboard
3. Clicks to resume from last step

### 3. Add Another Method
1. From dashboard, click "Add Another"
2. Browse available methods
3. Start fresh wizard

## Components

### SetupDashboard
Overview showing all workflows (in-progress, completed, available).

### SetupOverview
Pre-start screen showing requirements and estimated time.

### SetupStep
Generic step component that renders different step types:
- Info Collection (forms)
- External Action (OAuth)
- Verification (waiting)
- Configuration (settings)
- Test (connection check)

### SetupComplete
Success celebration with next actions.

## Props

```tsx
// SetupDashboard
interface SetupDashboardProps {
  activeWorkflows: SetupWorkflow[];
  completedWorkflows: SetupWorkflow[];
  availableMethods: PaymentMethod[];
  onContinue: (workflowId: string) => void;
  onStartNew: (methodId: string) => void;
}

// SetupStep
interface SetupStepProps {
  step: SetupStep;
  stepNumber: number;
  totalSteps: number;
  onBack: () => void;
  onNext: (data: Record<string, unknown>) => void;
  onSaveExit: () => void;
}
```

## Step Types

| Type | Purpose | UI |
|------|---------|-----|
| info | Collect credentials | Form fields |
| external | OAuth connection | External link button |
| verification | Wait for KYC | Loading state |
| config | Set preferences | Settings form |
| test | Verify connection | Test button |
