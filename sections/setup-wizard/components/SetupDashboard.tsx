import React from 'react';
import { Clock, CheckCircle2, AlertCircle, ArrowRight, Plus, RotateCcw } from 'lucide-react';

interface SetupWorkflow {
  id: string;
  paymentMethodId: string;
  paymentMethodName: string;
  status: 'not-started' | 'in-progress' | 'completed' | 'failed';
  currentStep: number;
  totalSteps: number;
  updatedAt: string;
  completedAt?: string;
}

interface SetupDashboardProps {
  activeWorkflows: SetupWorkflow[];
  completedWorkflows: SetupWorkflow[];
  availableMethods: { id: string; name: string; setupTime: string }[];
  onContinueSetup: (workflowId: string) => void;
  onStartSetup: (methodId: string) => void;
  onViewCompleted: (workflowId: string) => void;
}

const STATUS_CONFIG = {
  'not-started': {
    label: 'Not Started',
    color: 'bg-stone-100 text-stone-600 dark:bg-stone-800 dark:text-stone-400',
    icon: null,
  },
  'in-progress': {
    label: 'In Progress',
    color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-400',
    icon: Clock,
  },
  'completed': {
    label: 'Completed',
    color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-400',
    icon: CheckCircle2,
  },
  'failed': {
    label: 'Failed',
    color: 'bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-400',
    icon: AlertCircle,
  },
};

const METHOD_ICONS: Record<string, string> = {
  wise: '💸',
  'stripe-connect': '💳',
  crypto: '₿',
  ach: '🏦',
  'paypal-business': '🅿️',
};

export const SetupDashboard: React.FC<SetupDashboardProps> = ({
  activeWorkflows,
  completedWorkflows,
  availableMethods,
  onContinueSetup,
  onStartSetup,
  onViewCompleted,
}) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-stone-900 dark:text-stone-100 mb-2">
          Setup Wizard
        </h1>
        <p className="text-stone-600 dark:text-stone-400">
          Connect and configure your payment methods. Each setup guides you step by step.
        </p>
      </div>

      {/* Active Setups */}
      {activeWorkflows.length > 0 && (
        <section className="mb-10">
          <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-100 mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-500" />
            In Progress
          </h2>
          <div className="space-y-3">
            {activeWorkflows.map((workflow) => {
              const status = STATUS_CONFIG[workflow.status];
              const StatusIcon = status.icon;
              const progress = (workflow.currentStep / workflow.totalSteps) * 100;

              return (
                <div
                  key={workflow.id}
                  className="bg-white dark:bg-stone-900 rounded-xl border-2 border-stone-200 dark:border-stone-700 p-5 hover:border-blue-300 dark:hover:border-blue-700 transition-all"
                >
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div className="w-12 h-12 rounded-xl bg-stone-100 dark:bg-stone-800 flex items-center justify-center text-2xl">
                      {METHOD_ICONS[workflow.paymentMethodId] || '💰'}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-stone-900 dark:text-stone-100">
                          {workflow.paymentMethodName}
                        </h3>
                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${status.color}`}>
                          {StatusIcon && <StatusIcon className="w-3 h-3" />}
                          {status.label}
                        </span>
                      </div>

                      {/* Progress bar */}
                      <div className="mb-3">
                        <div className="flex items-center justify-between text-sm text-stone-500 dark:text-stone-400 mb-1">
                          <span>Step {workflow.currentStep} of {workflow.totalSteps}</span>
                          <span>{Math.round(progress)}%</span>
                        </div>
                        <div className="h-2 bg-stone-100 dark:bg-stone-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-linear-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-500"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      </div>

                      <p className="text-sm text-stone-500 dark:text-stone-400">
                        Last updated {formatDate(workflow.updatedAt)}
                      </p>
                    </div>

                    {/* Action */}
                    <button
                      onClick={() => onContinueSetup(workflow.id)}
                      className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-sm transition-all"
                    >
                      Continue
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Completed Setups */}
      {completedWorkflows.length > 0 && (
        <section className="mb-10">
          <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-100 mb-4 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
            Completed
            <span className="text-sm font-normal text-stone-500">({completedWorkflows.length})</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {completedWorkflows.map((workflow) => (
              <div
                key={workflow.id}
                onClick={() => onViewCompleted(workflow.id)}
                className="bg-white dark:bg-stone-900 rounded-xl border border-stone-200 dark:border-stone-700 p-4 hover:bg-stone-50 dark:hover:bg-stone-800 cursor-pointer transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center text-xl">
                    {METHOD_ICONS[workflow.paymentMethodId] || '💰'}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-stone-900 dark:text-stone-100">
                      {workflow.paymentMethodName}
                    </h3>
                    <p className="text-sm text-stone-500 dark:text-stone-400">
                      Completed {workflow.completedAt ? formatDate(workflow.completedAt) : ''}
                    </p>
                  </div>
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Available Methods */}
      <section>
        <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-100 mb-4 flex items-center gap-2">
          <Plus className="w-5 h-5 text-stone-400" />
          Add Payment Method
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {availableMethods.map((method) => (
            <button
              key={method.id}
              onClick={() => onStartSetup(method.id)}
              className="group bg-white dark:bg-stone-900 rounded-xl border-2 border-dashed border-stone-200 dark:border-stone-700 p-5 hover:border-blue-400 dark:hover:border-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/20 transition-all text-left"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-stone-100 dark:bg-stone-800 group-hover:bg-blue-100 dark:group-hover:bg-blue-900/50 flex items-center justify-center text-xl transition-colors">
                  {METHOD_ICONS[method.id] || '💰'}
                </div>
                <div>
                  <h3 className="font-semibold text-stone-900 dark:text-stone-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {method.name}
                  </h3>
                  <p className="text-sm text-stone-500 dark:text-stone-400">
                    ~{method.setupTime}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1 text-sm text-blue-600 dark:text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity">
                Start setup
                <ArrowRight className="w-4 h-4" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Empty State */}
      {activeWorkflows.length === 0 && completedWorkflows.length === 0 && (
        <div className="text-center py-16">
          <div className="w-16 h-16 rounded-full bg-stone-100 dark:bg-stone-800 flex items-center justify-center mx-auto mb-4">
            <RotateCcw className="w-8 h-8 text-stone-400" />
          </div>
          <h3 className="text-lg font-semibold text-stone-900 dark:text-stone-100 mb-2">
            No setups yet
          </h3>
          <p className="text-stone-600 dark:text-stone-400 mb-6 max-w-sm mx-auto">
            Start by selecting a payment method above to begin the setup process.
          </p>
        </div>
      )}
    </div>
  );
};
