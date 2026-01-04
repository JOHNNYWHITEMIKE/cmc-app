import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, Loader2, CheckCircle2, AlertCircle, Eye, EyeOff } from 'lucide-react';

type StepType = 'info' | 'external' | 'verification' | 'config' | 'test';

interface FormField {
  id: string;
  type: 'text' | 'email' | 'password' | 'select' | 'checkbox' | 'file' | 'textarea';
  label: string;
  placeholder?: string;
  required: boolean;
  helpText?: string;
  options?: { value: string; label: string }[];
}

interface SetupStepProps {
  stepNumber: number;
  totalSteps: number;
  title: string;
  description: string;
  type: StepType;
  fields?: FormField[];
  externalService?: string;
  isLoading?: boolean;
  error?: string;
  onNext: (data: Record<string, unknown>) => void;
  onBack: () => void;
  onSaveExit: () => void;
}

export const SetupStep: React.FC<SetupStepProps> = ({
  stepNumber,
  totalSteps,
  title,
  description,
  type,
  fields = [],
  externalService,
  isLoading = false,
  error,
  onNext,
  onBack,
  onSaveExit,
}) => {
  const [formData, setFormData] = useState<Record<string, unknown>>({});
  const [showPasswords, setShowPasswords] = useState<Record<string, boolean>>({});
  const [isConnecting, setIsConnecting] = useState(false);

  const progress = (stepNumber / totalSteps) * 100;

  const handleFieldChange = (fieldId: string, value: unknown) => {
    setFormData((prev) => ({ ...prev, [fieldId]: value }));
  };

  const handleSubmit = () => {
    onNext(formData);
  };

  const handleExternalConnect = () => {
    setIsConnecting(true);
    // Simulate external OAuth flow
    setTimeout(() => {
      setIsConnecting(false);
      onNext({ connected: true });
    }, 2000);
  };

  const isFormValid = () => {
    return fields.every((field) => {
      if (!field.required) return true;
      const value = formData[field.id];
      if (field.type === 'checkbox') return value === true;
      return value && String(value).trim().length > 0;
    });
  };

  const renderField = (field: FormField) => {
    const value = formData[field.id] ?? '';

    switch (field.type) {
      case 'text':
      case 'email':
        return (
          <input
            type={field.type}
            value={String(value)}
            onChange={(e) => handleFieldChange(field.id, e.target.value)}
            placeholder={field.placeholder}
            className="w-full px-4 py-3 rounded-xl border-2 border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 placeholder-stone-400 focus:border-blue-500 focus:outline-none transition-colors"
          />
        );

      case 'password':
        return (
          <div className="relative">
            <input
              type={showPasswords[field.id] ? 'text' : 'password'}
              value={String(value)}
              onChange={(e) => handleFieldChange(field.id, e.target.value)}
              placeholder={field.placeholder}
              className="w-full px-4 py-3 pr-12 rounded-xl border-2 border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 placeholder-stone-400 focus:border-blue-500 focus:outline-none transition-colors font-mono"
            />
            <button
              type="button"
              onClick={() => setShowPasswords((p) => ({ ...p, [field.id]: !p[field.id] }))}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-stone-400 hover:text-stone-600 dark:hover:text-stone-300"
            >
              {showPasswords[field.id] ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        );

      case 'textarea':
        return (
          <textarea
            value={String(value)}
            onChange={(e) => handleFieldChange(field.id, e.target.value)}
            placeholder={field.placeholder}
            rows={3}
            className="w-full px-4 py-3 rounded-xl border-2 border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 placeholder-stone-400 focus:border-blue-500 focus:outline-none transition-colors resize-none"
          />
        );

      case 'select':
        return (
          <select
            value={String(value)}
            onChange={(e) => handleFieldChange(field.id, e.target.value)}
            className="w-full px-4 py-3 rounded-xl border-2 border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 focus:border-blue-500 focus:outline-none transition-colors"
          >
            <option value="">Select...</option>
            {field.options?.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        );

      case 'checkbox':
        return (
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(value)}
              onChange={(e) => handleFieldChange(field.id, e.target.checked)}
              className="w-5 h-5 mt-0.5 rounded border-2 border-stone-300 dark:border-stone-600 text-blue-600 focus:ring-blue-500"
            />
            <span className="text-stone-700 dark:text-stone-300">{field.label}</span>
          </label>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-sm text-stone-500 dark:text-stone-400 mb-3">
          <span>Step {stepNumber} of {totalSteps}</span>
          <button
            onClick={onSaveExit}
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            Save & Exit
          </button>
        </div>
        <div className="h-2 bg-stone-200 dark:bg-stone-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-linear-to-r from-blue-500 to-blue-600 transition-all duration-500 ease-out rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Step Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-stone-900 dark:text-stone-100 mb-2">
          {title}
        </h1>
        <p className="text-stone-600 dark:text-stone-400">
          {description}
        </p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-xl p-4 mb-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0" />
            <p className="text-red-700 dark:text-red-400">{error}</p>
          </div>
        </div>
      )}

      {/* Step Content */}
      <div className="mb-8">
        {/* Info Collection Step */}
        {type === 'info' && (
          <div className="space-y-6">
            {fields.map((field) => (
              <div key={field.id}>
                {field.type !== 'checkbox' && (
                  <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-2">
                    {field.label}
                    {field.required && <span className="text-red-500 ml-1">*</span>}
                  </label>
                )}
                {renderField(field)}
                {field.helpText && (
                  <p className="text-sm text-stone-500 dark:text-stone-400 mt-1.5">
                    {field.helpText}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* External Authorization Step */}
        {type === 'external' && (
          <div className="bg-stone-50 dark:bg-stone-800/50 rounded-2xl p-8 text-center">
            <div className="w-20 h-20 rounded-2xl bg-white dark:bg-stone-700 shadow-lg flex items-center justify-center mx-auto mb-6 text-4xl">
              💳
            </div>
            <h2 className="text-xl font-semibold text-stone-900 dark:text-stone-100 mb-3">
              Connect to {externalService}
            </h2>
            <p className="text-stone-600 dark:text-stone-400 mb-6 max-w-md mx-auto">
              You'll be redirected to {externalService} to securely authorize your account. 
              We'll never see your login credentials.
            </p>
            <button
              onClick={handleExternalConnect}
              disabled={isConnecting}
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold rounded-xl shadow-lg transition-all"
            >
              {isConnecting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Connecting...
                </>
              ) : (
                <>
                  <ExternalLink className="w-5 h-5" />
                  Connect {externalService}
                </>
              )}
            </button>
          </div>
        )}

        {/* Verification Waiting Step */}
        {type === 'verification' && (
          <div className="bg-amber-50 dark:bg-amber-950/30 rounded-2xl p-8 text-center">
            <div className="w-20 h-20 rounded-full bg-amber-100 dark:bg-amber-900/50 flex items-center justify-center mx-auto mb-6">
              <Loader2 className="w-10 h-10 text-amber-600 dark:text-amber-400 animate-spin" />
            </div>
            <h2 className="text-xl font-semibold text-stone-900 dark:text-stone-100 mb-3">
              Verification in Progress
            </h2>
            <p className="text-stone-600 dark:text-stone-400 mb-6 max-w-md mx-auto">
              We're verifying your information. This usually takes 1-2 business days. 
              We'll notify you by email when it's complete.
            </p>
            <button
              onClick={() => onNext({ verified: true })}
              className="inline-flex items-center gap-2 px-4 py-2 border-2 border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300 font-medium rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 transition-all"
            >
              Check Status
            </button>
          </div>
        )}

        {/* Config Step */}
        {type === 'config' && (
          <div className="space-y-6">
            {fields.map((field) => (
              <div key={field.id}>
                {field.type !== 'checkbox' && (
                  <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-2">
                    {field.label}
                    {field.required && <span className="text-red-500 ml-1">*</span>}
                  </label>
                )}
                {renderField(field)}
                {field.helpText && (
                  <p className="text-sm text-stone-500 dark:text-stone-400 mt-1.5">
                    {field.helpText}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Test Connection Step */}
        {type === 'test' && (
          <div className="bg-emerald-50 dark:bg-emerald-950/30 rounded-2xl p-8 text-center">
            <div className="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h2 className="text-xl font-semibold text-stone-900 dark:text-stone-100 mb-3">
              Ready to Test
            </h2>
            <p className="text-stone-600 dark:text-stone-400 mb-6 max-w-md mx-auto">
              Everything looks good! Let's send a small test transaction to make sure 
              your connection is working properly.
            </p>
            <button
              onClick={() => onNext({ tested: true })}
              className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl shadow-lg transition-all"
            >
              Run Test
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>

      {/* Navigation */}
      {(type === 'info' || type === 'config') && (
        <div className="flex items-center justify-between pt-6 border-t border-stone-200 dark:border-stone-800">
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          <button
            onClick={handleSubmit}
            disabled={!isFormValid() || isLoading}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
              isFormValid() && !isLoading
                ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/25'
                : 'bg-stone-200 dark:bg-stone-800 text-stone-400 dark:text-stone-600 cursor-not-allowed'
            }`}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                Continue
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
};
