# Payment Method Advisor

The intelligent recommendation engine that helps users discover alternative payment methods.

## Overview

Users answer diagnostic questions about their business, and the AI recommends the best payment methods with clear explanations of fees, setup time, and compatibility.

## User Flows

### 1. First-Time User Onboarding
1. User lands on Advisor section
2. Sees welcome screen with value proposition
3. Starts guided questionnaire (6 steps)
4. Receives AI-powered recommendations
5. Can explore details or start setup

### 2. Return User
1. Option to update profile or get new recommendations
2. Previous answers pre-filled
3. Updated recommendations based on changes

### 3. Explore Method Details
1. Click on any recommended method
2. See full details: fees, timeline, requirements
3. Compare with alternatives
4. Start setup directly

## Components

### WelcomeScreen
First-time visitor landing with "Start Questionnaire" CTA.

### Questionnaire
Multi-step form collecting:
- Business type
- Customer description
- Monthly volume
- Average transaction size
- Reasons for exploring alternatives
- Customer regions

### RecommendationsList
Ranked list of payment methods with:
- Confidence score
- Key tags
- Quick actions

### MethodDetail (inside RecommendationsList)
Expandable details for each method.

## Props

```tsx
// WelcomeScreen
interface WelcomeScreenProps {
  onStartQuestionnaire: () => void;
}

// Questionnaire
interface QuestionnaireProps {
  onComplete: (data: QuestionnaireResponse) => void;
  onBack: () => void;
}

// RecommendationsList
interface RecommendationsListProps {
  paymentMethods: PaymentMethod[];
  onSelectMethod: (methodId: string) => void;
  onStartSetup: (methodId: string) => void;
}
```

## Integration

Wire up navigation to Setup Wizard:
```tsx
const handleStartSetup = (methodId: string) => {
  navigate(`/setup/${methodId}`);
};
```
