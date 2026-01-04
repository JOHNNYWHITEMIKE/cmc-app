# CMC Data Model

This document describes the core entities in CMC and their relationships.

## Core Entities

### User
Represents a creator or builder using CMC to accept payments.

| Field | Type | Description |
|-------|------|-------------|
| id | string | Unique identifier |
| email | string | Primary contact email |
| businessName | string | Name of the business or creator brand |
| businessType | enum | freelancer, creator, small-business, nonprofit, etc. |
| customerBase | string | Description of typical customers/audience |
| currentProcessor | enum | Current or last used processor (stripe, paypal, etc.) |
| rejectionReason | string | Why they were rejected (optional) |
| createdAt | date | Account creation date |
| updatedAt | date | Last profile update |

### BusinessProfile
Extended details about a user's business for recommendation and compliance.

| Field | Type | Description |
|-------|------|-------------|
| id | string | Unique identifier |
| userId | string | Foreign key to User |
| industry | string | Business industry/vertical |
| monthlyVolume | number | Estimated monthly transaction volume |
| averageTransactionSize | number | Average transaction amount in USD |
| targetRegions | string[] | Countries/regions where customers are located |
| complianceRequirements | string[] | Special compliance needs (KYC, AML, etc.) |
| riskProfile | enum | low, medium, high |
| preferredPaymentMethods | string[] | Previously used methods |

### PaymentMethod
Represents a supported payment method in CMC.

| Field | Type | Description |
|-------|------|-------------|
| id | string | Unique identifier (e.g., "wise", "crypto") |
| name | string | Display name (e.g., "Wise") |
| description | string | Brief description |
| fees | object | Fee structure (flat, percentage, tiered) |
| setupTime | string | Estimated setup duration |
| processingTime | string | Time for funds to clear |
| supportedRegions | string[] | Available countries/regions |
| complianceLevel | enum | low, medium, high |
| requirements | string[] | Setup requirements |

### SetupWorkflow
Represents a user's journey to set up a specific payment method.

| Field | Type | Description |
|-------|------|-------------|
| id | string | Unique identifier |
| userId | string | Foreign key to User |
| paymentMethodId | string | Foreign key to PaymentMethod |
| status | enum | not-started, in-progress, completed, failed |
| currentStep | number | Current step in workflow (1-based) |
| totalSteps | number | Total steps for this method |
| verificationStatus | enum | pending, verified, rejected |
| startedAt | date | When setup began |
| completedAt | date | When setup finished (optional) |

### Transaction
Represents a payment transaction.

| Field | Type | Description |
|-------|------|-------------|
| id | string | Unique identifier |
| userId | string | Foreign key to User |
| paymentMethodId | string | Foreign key to PaymentMethod |
| amount | number | Transaction amount |
| currency | string | ISO 4217 currency code |
| status | enum | pending, completed, failed, disputed, refunded |
| externalId | string | Transaction ID from processor |
| customerName | string | Name of the customer/payer |
| customerEmail | string | Email of customer (optional) |
| description | string | Invoice description or memo |
| processingFees | number | Fees charged by processor |
| netAmount | number | Amount received after fees |
| initiatedAt | date | When transaction was initiated |
| completedAt | date | When transaction cleared (optional) |

### Recommendation
Represents AI recommendation results for a user.

| Field | Type | Description |
|-------|------|-------------|
| id | string | Unique identifier |
| userId | string | Foreign key to User |
| recommendedMethods | array | List of recommended methods with rank, score, reasoning |
| generatedAt | date | When recommendation was created |
| basedOn | object | Input factors used |

## Relationships

```
User (1) → (many) BusinessProfile
User (1) → (many) SetupWorkflow
User (1) → (many) Transaction
User (1) → (many) Recommendation
User (1) → (1) UserPreference

PaymentMethod (1) → (many) SetupWorkflow
PaymentMethod (1) → (many) Transaction

SetupWorkflow (1) → (many) Transaction
Recommendation (many) → (many) PaymentMethod
```

## Implementation Notes

- **Flexibility**: The `metadata` field on Transaction allows custom business-specific data
- **Security**: Credentials in SetupWorkflow should be encrypted at rest
- **AI Learning**: UserPreference and Transaction history enable the recommendation engine
