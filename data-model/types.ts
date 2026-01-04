/**
 * CMC Core Data Model Types
 * 
 * TypeScript interfaces for all core entities.
 */

// ============================================================
// User & Business Profile
// ============================================================

export type BusinessType = 'freelancer' | 'creator' | 'small-business' | 'nonprofit' | 'marketplace' | 'saas' | 'other';
export type RejectionReason = 'rejected' | 'high-fees' | 'limited-options' | 'international' | 'restricted-industry' | 'other';
export type Region = 'US' | 'EU' | 'UK' | 'APAC' | 'LATAM' | 'MENA' | 'AFRICA';
export type RiskProfile = 'low' | 'medium' | 'high';

export interface User {
  id: string;
  email: string;
  businessName: string;
  businessType: BusinessType;
  customerBase: string;
  currentProcessor: 'stripe' | 'paypal' | 'square' | 'none' | 'other';
  rejectionReason?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface BusinessProfile {
  id: string;
  userId: string;
  industry: string;
  monthlyVolume: number;
  averageTransactionSize: number;
  targetRegions: Region[];
  complianceRequirements: string[];
  riskProfile: RiskProfile;
  preferredPaymentMethods: string[];
  updatedAt: Date;
}

// ============================================================
// Payment Methods
// ============================================================

export interface FeesBreakdown {
  type: 'flat' | 'percentage' | 'tiered' | 'mixed';
  amount?: number;
  percentage?: number;
  cap?: number;
  description: string;
}

export interface PaymentMethod {
  id: string;
  name: string;
  description: string;
  icon?: string;
  website?: string;
  fees: FeesBreakdown[];
  setupTime: string;
  processingTime: string;
  minTransaction: number;
  maxTransaction: number;
  supportedRegions: Region[];
  complianceLevel: 'low' | 'medium' | 'high';
  requiresVerification: boolean;
  requirements: string[];
  tags: string[];
  documentation: string;
  pros: string[];
  cons: string[];
}

// ============================================================
// Setup Workflow
// ============================================================

export type SetupStatus = 'not-started' | 'in-progress' | 'completed' | 'failed';
export type VerificationStatus = 'pending' | 'verified' | 'rejected' | 'not-required';
export type StepType = 'info' | 'external' | 'verification' | 'config' | 'test';

export interface FormField {
  id: string;
  type: 'text' | 'email' | 'password' | 'select' | 'checkbox' | 'file' | 'textarea';
  label: string;
  placeholder?: string;
  required: boolean;
  helpText?: string;
  options?: { value: string; label: string }[];
}

export interface SetupStep {
  id: string;
  title: string;
  description: string;
  type: StepType;
  fields?: FormField[];
  externalUrl?: string;
  externalService?: string;
  estimatedTime?: string;
  isOptional?: boolean;
}

export interface SetupWorkflow {
  id: string;
  userId: string;
  paymentMethodId: string;
  paymentMethodName: string;
  status: SetupStatus;
  currentStep: number;
  totalSteps: number;
  completedSteps: string[];
  stepData: Record<string, Record<string, unknown>>;
  verificationStatus: VerificationStatus;
  errorMessage?: string;
  startedAt: Date;
  updatedAt: Date;
  completedAt?: Date;
}

// ============================================================
// Transactions
// ============================================================

export type TransactionStatus = 'pending' | 'completed' | 'failed' | 'disputed' | 'refunded';

export interface Transaction {
  id: string;
  userId: string;
  paymentMethodId: string;
  paymentMethodName: string;
  amount: number;
  currency: string;
  status: TransactionStatus;
  externalId: string;
  customerName: string;
  customerEmail?: string;
  description: string;
  metadata?: Record<string, string>;
  processingFees: number;
  netAmount: number;
  initiatedAt: Date;
  completedAt?: Date;
  failureReason?: string;
}

// ============================================================
// Recommendations
// ============================================================

export interface RecommendedMethod {
  paymentMethodId: string;
  rank: number;
  confidenceScore: number;
  reasoning: string;
  riskFactors: string[];
  estimatedSetupTime: string;
  estimatedMonthlyFees: number;
}

export interface Recommendation {
  id: string;
  userId: string;
  recommendedMethods: RecommendedMethod[];
  generatedAt: Date;
  basedOn: {
    businessType: BusinessType;
    monthlyVolume: number;
    targetRegions: Region[];
  };
  expiresAt?: Date;
}

// ============================================================
// User Preferences
// ============================================================

export interface NotificationPreferences {
  emailNotifications: boolean;
  alertThreshold: number;
  digestFrequency: 'daily' | 'weekly' | 'none';
}

export interface UserPreference {
  id: string;
  userId: string;
  aiLearningEnabled: boolean;
  notificationPreferences: NotificationPreferences;
  theme: 'light' | 'dark' | 'auto';
  language: string;
  updatedAt: Date;
}
