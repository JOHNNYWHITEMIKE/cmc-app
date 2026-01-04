import React, { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp, Clock, DollarSign, Globe, ShieldCheck, Zap, ExternalLink } from 'lucide-react';

interface PaymentMethodRecommendation {
  paymentMethodId: string;
  rank: number;
  confidenceScore: number;
  reasoning: string;
  riskFactors: string[];
  estimatedSetupTime: string;
  estimatedMonthlyFees: number;
}

interface PaymentMethod {
  id: string;
  name: string;
  description: string;
  fees: { type: string; percentage?: number; amount?: number; cap?: number; description: string }[];
  setupTime: string;
  processingTime: string;
  supportedRegions: string[];
  complianceLevel: 'low' | 'medium' | 'high';
  requirements: string[];
  tags: string[];
  pros: string[];
  cons: string[];
}

interface RecommendationsListProps {
  recommendations: PaymentMethodRecommendation[];
  paymentMethods: PaymentMethod[];
  onSelectMethod: (methodId: string) => void;
  onStartSetup: (methodId: string) => void;
}

export const RecommendationsList: React.FC<RecommendationsListProps> = ({
  recommendations,
  paymentMethods,
  onSelectMethod,
  onStartSetup,
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const getMethod = (id: string) => paymentMethods.find((m) => m.id === id);

  const getRankBadge = (rank: number) => {
    const styles = {
      1: 'bg-gradient-to-r from-amber-400 to-amber-500 text-amber-950',
      2: 'bg-gradient-to-r from-stone-300 to-stone-400 text-stone-800',
      3: 'bg-gradient-to-r from-amber-600 to-amber-700 text-amber-100',
    };
    return styles[rank as keyof typeof styles] || 'bg-stone-200 dark:bg-stone-700 text-stone-600 dark:text-stone-300';
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-600 dark:text-emerald-400';
    if (score >= 60) return 'text-blue-600 dark:text-blue-400';
    if (score >= 40) return 'text-amber-600 dark:text-amber-400';
    return 'text-stone-500';
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 text-sm font-medium mb-4">
          <Zap className="w-4 h-4" />
          Recommendations Ready
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-stone-900 dark:text-stone-100 mb-4">
          Here's What Works for You
        </h1>
        <p className="text-stone-600 dark:text-stone-400 max-w-xl mx-auto">
          Based on your business type and customer base, these payment methods are your best options.
        </p>
      </div>

      {/* Recommendations List */}
      <div className="space-y-4">
        {recommendations.map((rec) => {
          const method = getMethod(rec.paymentMethodId);
          if (!method) return null;

          const isExpanded = expandedId === rec.paymentMethodId;

          return (
            <div
              key={rec.paymentMethodId}
              className={`rounded-2xl border-2 transition-all duration-300 overflow-hidden ${
                isExpanded
                  ? 'border-blue-500 bg-white dark:bg-stone-900 shadow-xl shadow-blue-500/10'
                  : 'border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 hover:border-stone-300 dark:hover:border-stone-600'
              }`}
            >
              {/* Card Header */}
              <div
                className="p-5 cursor-pointer"
                onClick={() => setExpandedId(isExpanded ? null : rec.paymentMethodId)}
              >
                <div className="flex items-start gap-4">
                  {/* Rank Badge */}
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${getRankBadge(rec.rank)}`}
                  >
                    #{rec.rank}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold text-stone-900 dark:text-stone-100">
                        {method.name}
                      </h3>
                      <span
                        className={`text-sm font-semibold ${getScoreColor(rec.confidenceScore)}`}
                      >
                        {rec.confidenceScore}% match
                      </span>
                    </div>

                    <p className="text-stone-600 dark:text-stone-400 text-sm mb-3">
                      {rec.reasoning}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {method.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400 text-xs font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Expand Icon */}
                  <button className="p-2 text-stone-400 hover:text-stone-600 dark:hover:text-stone-300 transition-colors">
                    {isExpanded ? (
                      <ChevronUp className="w-5 h-5" />
                    ) : (
                      <ChevronDown className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Expanded Details */}
              {isExpanded && (
                <div className="px-5 pb-5 border-t border-stone-100 dark:border-stone-800">
                  <div className="pt-5 grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Quick Stats */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950 flex items-center justify-center">
                          <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                          <div className="text-sm text-stone-500 dark:text-stone-400">Setup Time</div>
                          <div className="font-semibold text-stone-900 dark:text-stone-100">
                            {method.setupTime}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-emerald-50 dark:bg-emerald-950 flex items-center justify-center">
                          <DollarSign className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                        </div>
                        <div>
                          <div className="text-sm text-stone-500 dark:text-stone-400">Est. Monthly Fees</div>
                          <div className="font-semibold text-stone-900 dark:text-stone-100">
                            ${rec.estimatedMonthlyFees.toFixed(2)}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-amber-50 dark:bg-amber-950 flex items-center justify-center">
                          <Globe className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                        </div>
                        <div>
                          <div className="text-sm text-stone-500 dark:text-stone-400">Regions</div>
                          <div className="font-semibold text-stone-900 dark:text-stone-100">
                            {method.supportedRegions.join(', ')}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-purple-50 dark:bg-purple-950 flex items-center justify-center">
                          <ShieldCheck className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                        </div>
                        <div>
                          <div className="text-sm text-stone-500 dark:text-stone-400">Compliance</div>
                          <div className="font-semibold text-stone-900 dark:text-stone-100 capitalize">
                            {method.complianceLevel} complexity
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Pros & Cons */}
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 mb-2">
                          Advantages
                        </h4>
                        <ul className="space-y-1">
                          {method.pros.slice(0, 3).map((pro, i) => (
                            <li key={i} className="text-sm text-stone-600 dark:text-stone-400 flex items-start gap-2">
                              <span className="text-emerald-500 mt-1">✓</span>
                              {pro}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {rec.riskFactors.length > 0 && (
                        <div>
                          <h4 className="text-sm font-semibold text-amber-600 dark:text-amber-400 mb-2">
                            Considerations
                          </h4>
                          <ul className="space-y-1">
                            {rec.riskFactors.slice(0, 3).map((risk, i) => (
                              <li key={i} className="text-sm text-stone-600 dark:text-stone-400 flex items-start gap-2">
                                <span className="text-amber-500 mt-1">!</span>
                                {risk}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Fee Breakdown */}
                  <div className="mt-6 p-4 rounded-xl bg-stone-50 dark:bg-stone-800/50">
                    <h4 className="text-sm font-semibold text-stone-900 dark:text-stone-100 mb-2">
                      Fee Structure
                    </h4>
                    {method.fees.map((fee, i) => (
                      <p key={i} className="text-sm text-stone-600 dark:text-stone-400">
                        {fee.description}
                      </p>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="mt-6 flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={() => onStartSetup(rec.paymentMethodId)}
                      className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg shadow-blue-600/25 transition-all"
                    >
                      Start Setup
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onSelectMethod(rec.paymentMethodId)}
                      className="flex items-center justify-center gap-2 px-6 py-3 border-2 border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300 font-semibold rounded-xl hover:border-stone-300 dark:hover:border-stone-600 transition-all"
                    >
                      <ExternalLink className="w-4 h-4" />
                      View Full Details
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
