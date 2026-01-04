# Milestone 3: Payment Method Advisor

Build the intelligent recommendation engine that helps users discover payment methods.

## Objectives

- [ ] Create welcome screen with value proposition
- [ ] Build multi-step questionnaire form
- [ ] Display ranked recommendations
- [ ] Show detailed method information
- [ ] Write tests for user flows

## User Flows

1. **First-Time User**: Welcome → Questionnaire → Recommendations
2. **Return User**: Dashboard → Update Preferences → New Recommendations
3. **Explore Details**: Recommendations → Method Detail → Start Setup

## Components to Build

### 1. WelcomeScreen

Empty state for first-time visitors.

**Elements:**
- Headline: "Find Payment Methods That Work for You"
- Description of the service
- "Start Questionnaire" button
- Optional: social proof examples

### 2. Questionnaire

Multi-step form collecting diagnostic information.

**Steps:**
1. Business Type (radio: freelancer, creator, small-business, etc.)
2. Customer Description (textarea)
3. Monthly Volume (slider or number input)
4. Average Transaction Size (currency input)
5. Why Exploring Alternatives (checkboxes)
6. Customer Regions (multi-select)

**UI:**
- Progress bar showing current step
- One question per screen
- Back/Next buttons
- Validation before proceeding

### 3. RecommendationsList

Displays ranked payment method recommendations.

**Each card shows:**
- Rank badge (1st, 2nd, 3rd)
- Method name and icon
- Confidence score (percentage or bar)
- Short description
- Tags (e.g., "Fast Setup", "Low Fees")
- "View Details" and "Start Setup" buttons

### 4. MethodDetail

Expanded view of a single payment method.

**Sections:**
- Overview (description)
- Fees & Pricing (table)
- Timeline (setup time, processing time)
- Requirements (checklist)
- Supported Regions
- Comparison to alternatives

## Sample Data

Use the provided sample data from `sections/payment-method-advisor/sample-data.json`:

- `paymentMethods` — Available payment methods with details
- `sampleQuestionnaire` — Example questionnaire responses
- `sampleRecommendations` — Example recommendation results

## TypeScript Types

Import types from `sections/payment-method-advisor/types.ts`:

```tsx
import type { 
  BusinessType, 
  QuestionnaireResponse, 
  PaymentMethod,
  RecommendationResult 
} from './types';
```

## Implementation Notes

### Questionnaire State

```tsx
const [step, setStep] = useState(0);
const [formData, setFormData] = useState<Partial<QuestionnaireResponse>>({});

const handleNext = () => {
  if (validateCurrentStep()) {
    setStep(step + 1);
  }
};
```

### AI Recommendations

For MVP, use a simple scoring algorithm based on:
- Business type compatibility
- Region support
- Volume tier matching
- Fee structure optimization

Later, this can be replaced with an actual AI/ML service.

### Navigation to Setup

When user clicks "Start Setup", navigate to Setup Wizard with the method ID:

```tsx
navigate(`/setup/${methodId}`);
```

## Tests to Write

See `sections/payment-method-advisor/tests.md` for detailed test specifications.

**Key test scenarios:**
1. Complete questionnaire flow (all steps)
2. Validation prevents proceeding with invalid data
3. Recommendations display correctly after questionnaire
4. Method details show all required information
5. "Start Setup" navigates to Setup Wizard
6. Empty state shows for first-time users

## Verification

- [ ] Welcome screen displays for new users
- [ ] Questionnaire progresses through all steps
- [ ] Validation works on required fields
- [ ] Recommendations display after completion
- [ ] Method details expand with full info
- [ ] Navigation to Setup works
- [ ] Tests pass

## Next Milestone

→ [04-setup-wizard.md](./04-setup-wizard.md) — Build the integration assistant
