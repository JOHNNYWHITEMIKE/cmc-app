/**
 * TypeScript types for the Setup Wizard section
 */

// Setup workflow status
export type SetupStatus = 'not-started' | 'in-progress' | 'completed' | 'failed';
export type VerificationStatus = 'pending' | 'verified' | 'rejected' | 'not-required';
export type StepType = 'info' | 'external' | 'verification' | 'config' | 'test';

// Form field types
export interface FormField {
  id: string;
  type: 'text' | 'email' | 'password' | 'select' | 'checkbox' | 'file' | 'textarea';
  label: string;
  placeholder?: string;
  required: boolean;
  helpText?: string;
  options?: { value: string; label: string }[]; // For select fields
  validation?: {
    pattern?: string;
    minLength?: number;
    maxLength?: number;
    message?: string;
  };
}

// Setup step definition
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

// Payment method setup configuration
export interface MethodSetupConfig {
  paymentMethodId: string;
  paymentMethodName: string;
  icon?: string;
  estimatedTotalTime: string;
  requirements: {
    id: string;
    label: string;
    description?: string;
    isCompleted: boolean;
  }[];
  steps: SetupStep[];
}

// User's setup workflow instance
export interface SetupWorkflow {
  id: string;
  userId: string;
  paymentMethodId: string;
  paymentMethodName: string;
  status: SetupStatus;
  currentStep: number;
  totalSteps: number;
  completedSteps: string[];
  stepData: Record<string, Record<string, unknown>>; // Data collected per step
  verificationStatus: VerificationStatus;
  errorMessage?: string;
  startedAt: Date;
  updatedAt: Date;
  completedAt?: Date;
}

// UI State for the setup wizard
export interface SetupWizardState {
  activeWorkflows: SetupWorkflow[];
  completedWorkflows: SetupWorkflow[];
  currentWorkflow: SetupWorkflow | null;
  currentStepIndex: number;
  isLoading: boolean;
  isSaving: boolean;
  error: string | null;
}

// Step completion result
export interface StepResult {
  success: boolean;
  data?: Record<string, unknown>;
  error?: string;
  nextAction?: 'continue' | 'wait' | 'retry';
}
