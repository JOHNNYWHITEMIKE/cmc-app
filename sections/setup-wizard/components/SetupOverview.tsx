import React from 'react';
import { ArrowLeft, Clock, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';

interface Requirement {
  id: string;
  label: string;
  description?: string;
  isCompleted: boolean;
}

interface SetupOverviewProps {
  methodName: string;
  methodDescription?: string;
  estimatedTime: string;
  requirements: Requirement[];
  onStart: () => void;
  onBack: () => void;
}

const METHOD_ICONS: Record<string, string> = {
  Wise: '💸',
  'Stripe Connect': '💳',
  'Coinbase Commerce': '₿',
  'ACH Transfer': '🏦',
  'PayPal Business': '🅿️',
};

export const SetupOverview: React.FC<SetupOverviewProps> = ({
  methodName,
  methodDescription,
  estimatedTime,
  requirements,
  onStart,
  onBack,
}) => {
  const allRequirementsMet = requirements.every((r) => r.isCompleted);
  const completedCount = requirements.filter((r) => r.isCompleted).length;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Setup Wizard
      </button>

      {/* Header Card */}
      <div className="bg-linear-to-br from-blue-50 to-blue-100 dark:from-blue-950/50 dark:to-blue-900/30 rounded-2xl p-8 mb-8">
        <div className="flex items-start gap-5">
          <div className="w-16 h-16 rounded-2xl bg-white dark:bg-stone-800 shadow-lg flex items-center justify-center text-3xl">
            {METHOD_ICONS[methodName] || '💰'}
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-stone-900 dark:text-stone-100 mb-2">
              Set up {methodName}
            </h1>
            {methodDescription && (
              <p className="text-stone-600 dark:text-stone-400 mb-4">
                {methodDescription}
              </p>
            )}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-stone-600 dark:text-stone-400">
                <Clock className="w-4 h-4" />
                <span>~{estimatedTime}</span>
              </div>
              <div className="h-4 w-px bg-stone-300 dark:bg-stone-600" />
              <div className="flex items-center gap-2 text-sm text-stone-600 dark:text-stone-400">
                <CheckCircle2 className="w-4 h-4" />
                <span>{completedCount}/{requirements.length} requirements ready</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Requirements Checklist */}
      <div className="bg-white dark:bg-stone-900 rounded-xl border border-stone-200 dark:border-stone-700 p-6 mb-8">
        <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-100 mb-4">
          Before you begin
        </h2>
        <p className="text-stone-600 dark:text-stone-400 mb-6">
          Make sure you have the following ready to complete the setup process.
        </p>

        <ul className="space-y-4">
          {requirements.map((req) => (
            <li key={req.id} className="flex items-start gap-4">
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                  req.isCompleted
                    ? 'bg-emerald-100 dark:bg-emerald-900/50'
                    : 'bg-amber-100 dark:bg-amber-900/50'
                }`}
              >
                {req.isCompleted ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                )}
              </div>
              <div>
                <div
                  className={`font-medium ${
                    req.isCompleted
                      ? 'text-stone-900 dark:text-stone-100'
                      : 'text-amber-700 dark:text-amber-400'
                  }`}
                >
                  {req.label}
                </div>
                {req.description && (
                  <p className="text-sm text-stone-500 dark:text-stone-400 mt-0.5">
                    {req.description}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Warning if requirements not met */}
      {!allRequirementsMet && (
        <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-xl p-4 mb-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-medium text-amber-800 dark:text-amber-300 mb-1">
                Some requirements need attention
              </h3>
              <p className="text-sm text-amber-700 dark:text-amber-400">
                You can still start the setup, but you may need to pause and complete missing requirements.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex items-center gap-4">
        <button
          onClick={onStart}
          className={`flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-semibold shadow-lg transition-all ${
            allRequirementsMet
              ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/25'
              : 'bg-stone-600 hover:bg-stone-700 text-white shadow-stone-600/25'
          }`}
        >
          {allRequirementsMet ? 'Start Setup' : 'Start Anyway'}
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>

      {/* Info Footer */}
      <p className="text-center text-sm text-stone-500 dark:text-stone-400 mt-6">
        You can save and exit at any time. Your progress will be saved.
      </p>
    </div>
  );
};
