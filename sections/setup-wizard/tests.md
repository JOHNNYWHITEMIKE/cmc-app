# Setup Wizard — Test Instructions

Write tests to verify the Setup Wizard works correctly.

---

## User Flow Tests

### Test: Complete Setup Flow
**Given** a user starts setup for a payment method  
**When** they complete all steps successfully  
**Then** they should see the completion screen with success message

**Steps to verify:**
1. Overview shows requirements and estimated time
2. Each step renders correct content
3. Form validation works on info steps
4. Progress updates with each step
5. Completion screen shows after final step

### Test: Resume Incomplete Setup
**Given** a user has an in-progress setup at step 3  
**When** they return to the Setup Wizard  
**Then** they should see the workflow in "In Progress" and resume from step 3

### Test: Requirements Block Start
**Given** a method requires completed email verification  
**When** email is not verified  
**Then** "Start Setup" button should be disabled with explanation

---

## Component Tests

### Test: SetupDashboard Renders States
**Then** dashboard should show:
- In-progress workflows with progress indicators
- Completed workflows with success badges
- Available methods with "Start" buttons
- Empty state when no workflows exist

### Test: SetupOverview Shows Requirements
**Given** a method with 3 requirements  
**When** SetupOverview is rendered  
**Then** display:
- Method name and description
- Estimated time
- 3 requirement items with status
- Start button (enabled/disabled based on requirements)

### Test: Info Step Validation
**Given** an info collection step with required fields  
**When** user tries to proceed without filling required fields  
**Then** show validation errors and prevent navigation

### Test: External Auth Step
**Given** an external auth step for "Wise"  
**When** rendered  
**Then** show:
- Wise logo
- Explanation text
- "Connect to Wise" button
- Loading state after click

### Test: Verification Waiting Step
**Given** a verification step in "pending" state  
**Then** show:
- Loading/pending indicator
- Estimated wait time
- "Check Status" button
- Cancel option

---

## Edge Cases

### Test: Save and Exit
**Given** user is on step 2 of 5  
**When** they click "Save & Exit"  
**Then** progress is saved and they return to dashboard

### Test: Step Failure
**Given** a step fails (e.g., external auth rejected)  
**When** failure occurs  
**Then** show error message with retry option

### Test: Already Completed Method
**Given** a method is already set up  
**When** viewing in dashboard  
**Then** show "View Settings" instead of "Start Setup"

---

## Accessibility Tests

### Test: Form Field Labels
- All inputs have associated labels
- Required fields indicated
- Help text available for complex fields

### Test: Progress Announcement
- Screen readers announce "Step 2 of 5"
- Step titles are announced on navigation

---

## Sample Test Data

```tsx
import sampleData from './sample-data.json';
const { methodConfigs, activeWorkflows, completedWorkflows } = sampleData;
```
