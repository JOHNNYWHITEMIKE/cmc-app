import React from 'react';
import { CheckCircle2, ArrowRight, PartyPopper, ExternalLink } from 'lucide-react';

interface SetupCompleteProps {
  methodName: string;
  onGoToTransactions: () => void;
  onAddAnother: () => void;
  onTestConnection: () => void;
}

export const SetupComplete: React.FC<SetupCompleteProps> = ({
  methodName,
  onGoToTransactions,
  onAddAnother,
  onTestConnection,
}) => {
  return (
    <div className="max-w-xl mx-auto px-4 py-16 text-center">
      {/* Celebration Animation */}
      <div className="relative mb-8">
        <div className="w-24 h-24 rounded-full bg-linear-to-br from-emerald-400 to-emerald-600 flex items-center justify-center mx-auto shadow-2xl shadow-emerald-500/30 animate-bounce-slow">
          <CheckCircle2 className="w-12 h-12 text-white" />
        </div>
        {/* Confetti particles */}
        <div className="absolute inset-0 pointer-events-none">
          <PartyPopper className="absolute top-0 left-1/4 w-6 h-6 text-amber-400 animate-float" />
          <PartyPopper className="absolute top-2 right-1/4 w-5 h-5 text-blue-400 animate-float-delayed" />
        </div>
      </div>

      {/* Success Message */}
      <h1 className="text-3xl font-bold text-stone-900 dark:text-stone-100 mb-4">
        Setup Complete! 🎉
      </h1>
      <p className="text-lg text-stone-600 dark:text-stone-400 mb-8">
        <span className="font-semibold text-stone-900 dark:text-stone-100">{methodName}</span> is now 
        connected and ready to accept payments.
      </p>

      {/* Summary Card */}
      <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-700 p-6 mb-8 text-left">
        <h2 className="font-semibold text-stone-900 dark:text-stone-100 mb-4">
          What's been set up
        </h2>
        <ul className="space-y-3">
          {[
            'Account connected and verified',
            'Payment preferences configured',
            'Notifications enabled',
            'Ready to receive payments',
          ].map((item, i) => (
            <li key={i} className="flex items-center gap-3 text-stone-600 dark:text-stone-400">
              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        <button
          onClick={onGoToTransactions}
          className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg shadow-blue-600/25 transition-all"
        >
          Go to Transactions
          <ArrowRight className="w-5 h-5" />
        </button>

        <div className="flex gap-3">
          <button
            onClick={onTestConnection}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 border-2 border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300 font-medium rounded-xl hover:bg-stone-50 dark:hover:bg-stone-800 transition-all"
          >
            <ExternalLink className="w-4 h-4" />
            Test Connection
          </button>
          <button
            onClick={onAddAnother}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 border-2 border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300 font-medium rounded-xl hover:bg-stone-50 dark:hover:bg-stone-800 transition-all"
          >
            Add Another Method
          </button>
        </div>
      </div>

      {/* Tip */}
      <p className="text-sm text-stone-500 dark:text-stone-400 mt-8">
        💡 Tip: Having multiple payment methods increases your conversion rate and gives 
        customers more options.
      </p>

      {/* CSS for animations */}
      <style>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); opacity: 1; }
          50% { transform: translateY(-20px) rotate(15deg); opacity: 0.7; }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0) rotate(0deg); opacity: 1; }
          50% { transform: translateY(-15px) rotate(-10deg); opacity: 0.8; }
        }
        .animate-bounce-slow { animation: bounce-slow 2s ease-in-out infinite; }
        .animate-float { animation: float 3s ease-in-out infinite; }
        .animate-float-delayed { animation: float-delayed 3s ease-in-out infinite 0.5s; }
      `}</style>
    </div>
  );
};
