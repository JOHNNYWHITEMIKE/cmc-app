import React from 'react';
import { ArrowRight, Sparkles, Shield, Zap, Globe } from 'lucide-react';

interface WelcomeScreenProps {
  onStartQuestionnaire: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStartQuestionnaire }) => {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 py-12">
      {/* Hero Section */}
      <div className="max-w-3xl mx-auto text-center">
        {/* Floating badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 text-sm font-medium mb-8 animate-fade-in">
          <Sparkles className="w-4 h-4" />
          AI-Powered Recommendations
        </div>

        {/* Main headline with gradient */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
          Find Payment Methods
          <span className="block bg-gradient-to-r from-blue-600 via-emerald-500 to-blue-600 bg-clip-text text-transparent">
            That Actually Work
          </span>
        </h1>

        {/* Subheading */}
        <p className="text-lg md:text-xl text-stone-600 dark:text-stone-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Rejected by Stripe? PayPal holding your funds? We'll find alternatives that fit your 
          business—no judgment, just solutions.
        </p>

        {/* CTA Button */}
        <button
          onClick={onStartQuestionnaire}
          className="group inline-flex items-center gap-3 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-2xl shadow-lg shadow-blue-600/25 hover:shadow-xl hover:shadow-blue-600/30 transition-all duration-300 hover:-translate-y-0.5"
        >
          Start Questionnaire
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>

        <p className="text-sm text-stone-500 dark:text-stone-500 mt-4">
          Takes about 2 minutes • No signup required
        </p>
      </div>

      {/* Feature Pills */}
      <div className="flex flex-wrap justify-center gap-4 mt-16 max-w-2xl">
        {[
          { icon: Shield, label: 'Alternative Processors', color: 'emerald' },
          { icon: Zap, label: 'Fast Setup', color: 'amber' },
          { icon: Globe, label: 'International Options', color: 'blue' },
        ].map(({ icon: Icon, label, color }) => (
          <div
            key={label}
            className={`flex items-center gap-2 px-4 py-2 rounded-full border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-300 text-sm font-medium shadow-sm`}
          >
            <Icon className={`w-4 h-4 text-${color}-500`} />
            {label}
          </div>
        ))}
      </div>

      {/* Social Proof */}
      <div className="mt-20 text-center">
        <p className="text-sm text-stone-500 dark:text-stone-500 mb-4">
          Trusted by 2,000+ creators who needed alternatives
        </p>
        <div className="flex items-center justify-center gap-1">
          {[...Array(5)].map((_, i) => (
            <svg
              key={i}
              className="w-5 h-5 text-amber-400 fill-current"
              viewBox="0 0 20 20"
            >
              <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
            </svg>
          ))}
          <span className="ml-2 text-sm font-medium text-stone-700 dark:text-stone-300">
            4.9/5 rating
          </span>
        </div>
      </div>

      {/* Decorative gradient orbs */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400/20 dark:bg-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-400/20 dark:bg-emerald-600/10 rounded-full blur-3xl" />
      </div>
    </div>
  );
};
