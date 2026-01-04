/**
 * TypeScript types for the Payment Method Advisor section
 */

// Questionnaire Responses
export type BusinessType = 'freelancer' | 'creator' | 'small-business' | 'nonprofit' | 'marketplace' | 'saas' | 'other';
export type RejectionReason = 'rejected' | 'high-fees' | 'limited-options' | 'international' | 'restricted-industry' | 'other';
export type Region = 'US' | 'EU' | 'UK' | 'APAC' | 'LATAM' | 'MENA' | 'AFRICA';

export interface QuestionnaireResponse {
  userId: string;
  businessType: BusinessType;
  customerDescription: string;
  monthlyVolume: number;
  averageTransactionSize: number;
  rejectionReasons: RejectionReason[];
  customerRegions: Region[];
  completedAt: Date;
}

// Payment Method Details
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

// Recommendation
export interface RecommendationResult {
  id: string;
  userId: string;
  questionnaire: QuestionnaireResponse;
  recommendations: {
    paymentMethodId: string;
    rank: number;
    confidenceScore: number; // 0-100
    reasoning: string;
    riskFactors: string[];
    estimatedSetupTime: string;
    estimatedMonthlyFees: number;
  }[];
  generatedAt: Date;
  expiresAt?: Date;
}

// UI State
export enum QuestionnaireStep {
  Welcome = 0,
  BusinessType = 1,
  CustomerDescription = 2,
  MonthlyVolume = 3,
  TransactionSize = 4,
  RejectionReasons = 5,
  CustomerRegions = 6,
  Summary = 7,
}

export interface AdvisorPageState {
  currentStep: QuestionnaireStep;
  formData: Partial<QuestionnaireResponse>;
  recommendations: RecommendationResult | null;
  selectedMethodId: string | null;
  isLoading: boolean;
  error: string | null;
}
