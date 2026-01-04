import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import type { BusinessType, RejectionReason, Region, QuestionnaireResponse } from '../../../../product/sections/payment-method-advisor/types';

interface QuestionnaireProps {
  onComplete: (data: Partial<QuestionnaireResponse>) => void;
  onBack: () => void;
}

const STEPS = [
  { id: 'businessType', title: 'What type of business do you run?' },
  { id: 'customerDescription', title: 'Describe your typical customer' },
  { id: 'monthlyVolume', title: 'How many transactions per month?' },
  { id: 'averageTransactionSize', title: 'What\'s your average transaction?' },
  { id: 'rejectionReasons', title: 'Why are you exploring alternatives?' },
  { id: 'customerRegions', title: 'Where are your customers located?' },
];

const BUSINESS_TYPES: { value: BusinessType; label: string; description: string }[] = [
  { value: 'freelancer', label: 'Freelancer', description: 'Individual providing services' },
  { value: 'creator', label: 'Creator', description: 'Digital products, courses, content' },
  { value: 'small-business', label: 'Small Business', description: 'Physical or online store' },
  { value: 'nonprofit', label: 'Nonprofit', description: 'Charity or community org' },
  { value: 'marketplace', label: 'Marketplace', description: 'Platform connecting buyers & sellers' },
  { value: 'saas', label: 'SaaS', description: 'Software subscription service' },
];

const REJECTION_REASONS: { value: RejectionReason; label: string }[] = [
  { value: 'rejected', label: 'Rejected by a processor (Stripe, PayPal, etc.)' },
  { value: 'high-fees', label: 'Current fees are too high' },
  { value: 'limited-options', label: 'Limited payment options for customers' },
  { value: 'international', label: 'Need better international support' },
  { value: 'restricted-industry', label: 'Industry restrictions (high-risk category)' },
  { value: 'other', label: 'Other reasons' },
];

const REGIONS: { value: Region; label: string }[] = [
  { value: 'US', label: 'United States' },
  { value: 'EU', label: 'Europe' },
  { value: 'UK', label: 'United Kingdom' },
  { value: 'APAC', label: 'Asia Pacific' },
  { value: 'LATAM', label: 'Latin America' },
  { value: 'MENA', label: 'Middle East & North Africa' },
  { value: 'AFRICA', label: 'Sub-Saharan Africa' },
];

export const Questionnaire: React.FC<QuestionnaireProps> = ({ onComplete, onBack }) => {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<Partial<QuestionnaireResponse>>({
    businessType: undefined,
    customerDescription: '',
    monthlyVolume: 50,
    averageTransactionSize: 25,
    rejectionReasons: [],
    customerRegions: [],
  });

  const currentStep = STEPS[step];
  const progress = ((step + 1) / STEPS.length) * 100;

  const canProceed = () => {
    switch (currentStep.id) {
      case 'businessType':
        return !!formData.businessType;
      case 'customerDescription':
        return (formData.customerDescription?.length ?? 0) > 10;
      case 'monthlyVolume':
        return (formData.monthlyVolume ?? 0) > 0;
      case 'averageTransactionSize':
        return (formData.averageTransactionSize ?? 0) > 0;
      case 'rejectionReasons':
        return (formData.rejectionReasons?.length ?? 0) > 0;
      case 'customerRegions':
        return (formData.customerRegions?.length ?? 0) > 0;
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (step < STEPS.length - 1) {
      setStep(step + 1);
    } else {
      onComplete(formData);
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1);
    } else {
      onBack();
    }
  };

  return (
    <div className="min-h-[80vh] flex flex-col max-w-2xl mx-auto px-4 py-8">
      {/* Progress Bar */}
      <div className="mb-12">
        <div className="flex items-center justify-between text-sm text-stone-500 dark:text-stone-400 mb-3">
          <span>Step {step + 1} of {STEPS.length}</span>
          <span>{Math.round(progress)}% complete</span>
        </div>
        <div className="h-2 bg-stone-200 dark:bg-stone-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-500 ease-out rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question Container */}
      <div className="flex-1 flex flex-col">
        <h2 className="text-2xl md:text-3xl font-bold text-stone-900 dark:text-stone-100 mb-8">
          {currentStep.title}
        </h2>

        {/* Step Content */}
        <div className="flex-1">
          {/* Business Type */}
          {currentStep.id === 'businessType' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {BUSINESS_TYPES.map(({ value, label, description }) => (
                <button
                  key={value}
                  onClick={() => setFormData({ ...formData, businessType: value })}
                  className={`p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                    formData.businessType === value
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/50'
                      : 'border-stone-200 dark:border-stone-700 hover:border-stone-300 dark:hover:border-stone-600'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-stone-900 dark:text-stone-100">{label}</span>
                    {formData.businessType === value && (
                      <Check className="w-5 h-5 text-blue-500" />
                    )}
                  </div>
                  <p className="text-sm text-stone-500 dark:text-stone-400 mt-1">{description}</p>
                </button>
              ))}
            </div>
          )}

          {/* Customer Description */}
          {currentStep.id === 'customerDescription' && (
            <div>
              <textarea
                value={formData.customerDescription}
                onChange={(e) => setFormData({ ...formData, customerDescription: e.target.value })}
                placeholder="e.g., Small business owners looking for design services, mostly in the US..."
                className="w-full h-40 p-4 rounded-xl border-2 border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 placeholder-stone-400 focus:border-blue-500 focus:outline-none resize-none transition-colors"
              />
              <p className="text-sm text-stone-500 dark:text-stone-400 mt-2">
                The more detail you provide, the better our recommendations will be.
              </p>
            </div>
          )}

          {/* Monthly Volume */}
          {currentStep.id === 'monthlyVolume' && (
            <div>
              <div className="flex items-center gap-4 mb-6">
                <input
                  type="number"
                  value={formData.monthlyVolume}
                  onChange={(e) => setFormData({ ...formData, monthlyVolume: parseInt(e.target.value) || 0 })}
                  className="w-32 p-4 rounded-xl border-2 border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 text-2xl font-bold text-center text-stone-900 dark:text-stone-100 focus:border-blue-500 focus:outline-none transition-colors"
                />
                <span className="text-lg text-stone-600 dark:text-stone-400">transactions per month</span>
              </div>
              <input
                type="range"
                min="1"
                max="1000"
                value={formData.monthlyVolume}
                onChange={(e) => setFormData({ ...formData, monthlyVolume: parseInt(e.target.value) })}
                className="w-full h-2 bg-stone-200 dark:bg-stone-700 rounded-full appearance-none cursor-pointer accent-blue-500"
              />
              <div className="flex justify-between text-sm text-stone-500 dark:text-stone-400 mt-2">
                <span>1</span>
                <span>250</span>
                <span>500</span>
                <span>1000+</span>
              </div>
            </div>
          )}

          {/* Average Transaction Size */}
          {currentStep.id === 'averageTransactionSize' && (
            <div>
              <div className="flex items-center gap-2 mb-6">
                <span className="text-3xl font-bold text-stone-400">$</span>
                <input
                  type="number"
                  value={formData.averageTransactionSize}
                  onChange={(e) => setFormData({ ...formData, averageTransactionSize: parseFloat(e.target.value) || 0 })}
                  className="w-40 p-4 rounded-xl border-2 border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 text-3xl font-bold text-stone-900 dark:text-stone-100 focus:border-blue-500 focus:outline-none transition-colors"
                />
                <span className="text-lg text-stone-600 dark:text-stone-400">USD</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {[10, 25, 50, 100, 250, 500].map((amount) => (
                  <button
                    key={amount}
                    onClick={() => setFormData({ ...formData, averageTransactionSize: amount })}
                    className={`px-4 py-2 rounded-lg border transition-all ${
                      formData.averageTransactionSize === amount
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400'
                        : 'border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-400 hover:border-stone-300'
                    }`}
                  >
                    ${amount}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Rejection Reasons */}
          {currentStep.id === 'rejectionReasons' && (
            <div className="space-y-3">
              {REJECTION_REASONS.map(({ value, label }) => (
                <button
                  key={value}
                  onClick={() => {
                    const current = formData.rejectionReasons ?? [];
                    const updated = current.includes(value)
                      ? current.filter((r) => r !== value)
                      : [...current, value];
                    setFormData({ ...formData, rejectionReasons: updated });
                  }}
                  className={`w-full p-4 rounded-xl border-2 text-left transition-all duration-200 flex items-center gap-3 ${
                    formData.rejectionReasons?.includes(value)
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/50'
                      : 'border-stone-200 dark:border-stone-700 hover:border-stone-300 dark:hover:border-stone-600'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                      formData.rejectionReasons?.includes(value)
                        ? 'border-blue-500 bg-blue-500'
                        : 'border-stone-300 dark:border-stone-600'
                    }`}
                  >
                    {formData.rejectionReasons?.includes(value) && (
                      <Check className="w-3 h-3 text-white" />
                    )}
                  </div>
                  <span className="text-stone-900 dark:text-stone-100">{label}</span>
                </button>
              ))}
            </div>
          )}

          {/* Customer Regions */}
          {currentStep.id === 'customerRegions' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {REGIONS.map(({ value, label }) => (
                <button
                  key={value}
                  onClick={() => {
                    const current = formData.customerRegions ?? [];
                    const updated = current.includes(value)
                      ? current.filter((r) => r !== value)
                      : [...current, value];
                    setFormData({ ...formData, customerRegions: updated });
                  }}
                  className={`p-4 rounded-xl border-2 text-left transition-all duration-200 flex items-center gap-3 ${
                    formData.customerRegions?.includes(value)
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/50'
                      : 'border-stone-200 dark:border-stone-700 hover:border-stone-300 dark:hover:border-stone-600'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                      formData.customerRegions?.includes(value)
                        ? 'border-blue-500 bg-blue-500'
                        : 'border-stone-300 dark:border-stone-600'
                    }`}
                  >
                    {formData.customerRegions?.includes(value) && (
                      <Check className="w-3 h-3 text-white" />
                    )}
                  </div>
                  <span className="text-stone-900 dark:text-stone-100">{label}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between pt-8 mt-8 border-t border-stone-200 dark:border-stone-800">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 px-4 py-2 text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          <button
            onClick={handleNext}
            disabled={!canProceed()}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
              canProceed()
                ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/25'
                : 'bg-stone-200 dark:bg-stone-800 text-stone-400 dark:text-stone-600 cursor-not-allowed'
            }`}
          >
            {step === STEPS.length - 1 ? 'Get Recommendations' : 'Continue'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
