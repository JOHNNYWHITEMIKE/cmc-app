# Payment Method Advisor — Test Instructions

Write tests to verify the Payment Method Advisor works correctly. Adapt these specifications to your test framework (Jest, Vitest, Playwright, Cypress, etc.).

---

## User Flow Tests

### Test: Complete Questionnaire Flow
**Given** a new user visits the Advisor section  
**When** they complete all questionnaire steps with valid data  
**Then** they should see a list of recommended payment methods

**Steps to verify:**
1. Welcome screen displays with "Start Questionnaire" button
2. Clicking button shows first question (Business Type)
3. Selecting an option enables "Next" button
4. Progress bar updates with each step
5. All 6 steps can be completed
6. After final step, recommendations display

### Test: Questionnaire Validation
**Given** a user is on any questionnaire step  
**When** they try to proceed without providing required input  
**Then** they should see a validation error and cannot proceed

**Scenarios:**
- Business type: Must select one option
- Customer description: Must enter at least 10 characters
- Monthly volume: Must be a positive number
- Average transaction: Must be a positive number
- Alternatives reason: Must select at least one
- Customer regions: Must select at least one

### Test: Back Navigation
**Given** a user is on step 3 of the questionnaire  
**When** they click the "Back" button  
**Then** they should return to step 2 with their previous answer preserved

### Test: Recommendations Display
**Given** a user completes the questionnaire  
**Then** they should see recommendations with:
- At least one recommended method
- Rank badges (1st, 2nd, 3rd...)
- Confidence scores
- Method descriptions
- "View Details" and "Start Setup" buttons

---

## Component Tests

### Test: WelcomeScreen Renders
**When** WelcomeScreen is rendered  
**Then** it should display:
- Headline text
- Description text
- "Start Questionnaire" button
- Button triggers onStartQuestionnaire callback

### Test: Questionnaire Step Rendering
**For each step type:**
- Business Type: Radio buttons render for all options
- Customer Description: Textarea renders with placeholder
- Monthly Volume: Number input or slider renders
- Transaction Size: Currency input renders
- Alternatives: Checkbox group renders
- Regions: Multi-select renders

### Test: RecommendationsList Renders Methods
**Given** a list of payment methods  
**When** RecommendationsList is rendered  
**Then** each method shows:
- Method name
- Confidence score (as percentage or bar)
- Tags/badges
- Action buttons

### Test: Method Details Expand
**Given** a RecommendationsList is rendered  
**When** user clicks "View Details" on a method  
**Then** expanded view shows:
- Full description
- Fee breakdown
- Setup time
- Processing time
- Requirements list
- Supported regions

---

## Edge Cases

### Test: Empty State
**Given** recommendation algorithm returns no matches  
**When** user completes questionnaire  
**Then** show friendly message: "No perfect matches found" with suggestions

### Test: Single Recommendation
**Given** only one method matches criteria  
**Then** display single card without ranking

### Test: Return User with Saved Data
**Given** user previously completed questionnaire  
**When** they return to Advisor  
**Then** show option to "Update Preferences" or "View Recommendations"

---

## Accessibility Tests

### Test: Keyboard Navigation
- Tab through all form fields
- Enter/Space to select radio buttons
- Arrow keys to navigate options
- Focus visible on all interactive elements

### Test: Screen Reader
- Questions have proper labels
- Progress announced ("Step 2 of 6")
- Validation errors announced
- Recommendations have descriptive text

---

## Sample Test Data

Use the provided sample data:
```tsx
import sampleData from './sample-data.json';
const { paymentMethods, sampleQuestionnaire } = sampleData;
```
