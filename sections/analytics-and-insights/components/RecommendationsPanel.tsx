import { 
  Sparkles, 
  Plus, 
  Settings, 
  Lightbulb, 
  AlertTriangle,
  ArrowRight,
  X,
  TrendingUp
} from 'lucide-react';
import type { AIRecommendation } from '../../../../product/sections/analytics-and-insights/types';

interface RecommendationsPanelProps {
  recommendations: AIRecommendation[];
  onDismiss?: (id: string) => void;
  onAction?: (recommendation: AIRecommendation) => void;
}

export function RecommendationsPanel({ recommendations, onDismiss, onAction }: RecommendationsPanelProps) {
  const getTypeIcon = (type: AIRecommendation['type']) => {
    switch (type) {
      case 'add-method':
        return <Plus className="w-4 h-4" />;
      case 'optimize':
        return <Settings className="w-4 h-4" />;
      case 'opportunity':
        return <Lightbulb className="w-4 h-4" />;
      case 'alert':
        return <AlertTriangle className="w-4 h-4" />;
    }
  };

  const getTypeStyles = (type: AIRecommendation['type']) => {
    switch (type) {
      case 'add-method':
        return {
          bg: 'bg-blue-50 dark:bg-blue-900/20',
          border: 'border-blue-200 dark:border-blue-800',
          icon: 'text-blue-600 dark:text-blue-400',
          iconBg: 'bg-blue-100 dark:bg-blue-900/30'
        };
      case 'optimize':
        return {
          bg: 'bg-emerald-50 dark:bg-emerald-900/20',
          border: 'border-emerald-200 dark:border-emerald-800',
          icon: 'text-emerald-600 dark:text-emerald-400',
          iconBg: 'bg-emerald-100 dark:bg-emerald-900/30'
        };
      case 'opportunity':
        return {
          bg: 'bg-amber-50 dark:bg-amber-900/20',
          border: 'border-amber-200 dark:border-amber-800',
          icon: 'text-amber-600 dark:text-amber-400',
          iconBg: 'bg-amber-100 dark:bg-amber-900/30'
        };
      case 'alert':
        return {
          bg: 'bg-red-50 dark:bg-red-900/20',
          border: 'border-red-200 dark:border-red-800',
          icon: 'text-red-600 dark:text-red-400',
          iconBg: 'bg-red-100 dark:bg-red-900/30'
        };
    }
  };

  const getPriorityBadge = (priority: AIRecommendation['priority']) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300';
      case 'medium':
        return 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300';
      case 'low':
        return 'bg-stone-100 dark:bg-stone-700 text-stone-600 dark:text-stone-400';
    }
  };

  const highPriorityCount = recommendations.filter(r => r.priority === 'high').length;

  return (
    <div className="rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-violet-100 dark:bg-violet-900/30">
            <Sparkles className="w-5 h-5 text-violet-600 dark:text-violet-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-stone-900 dark:text-white">AI Recommendations</h3>
            <p className="text-sm text-stone-500 dark:text-stone-400">
              Personalized suggestions to grow your revenue
            </p>
          </div>
        </div>
        {highPriorityCount > 0 && (
          <span className="px-2.5 py-1 text-xs font-medium bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-full">
            {highPriorityCount} high priority
          </span>
        )}
      </div>

      {/* Recommendations List */}
      <div className="space-y-4">
        {recommendations.map((rec) => {
          const styles = getTypeStyles(rec.type);
          
          return (
            <div 
              key={rec.id}
              className={`p-4 rounded-lg border ${styles.bg} ${styles.border} transition-all hover:shadow-sm`}
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className={`p-2 rounded-lg ${styles.iconBg} ${styles.icon}`}>
                  {getTypeIcon(rec.type)}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium text-stone-900 dark:text-white">
                          {rec.title}
                        </h4>
                        <span className={`px-1.5 py-0.5 text-xs font-medium rounded ${getPriorityBadge(rec.priority)}`}>
                          {rec.priority}
                        </span>
                      </div>
                      <p className="text-sm text-stone-600 dark:text-stone-400 mb-2">
                        {rec.description}
                      </p>
                    </div>
                    
                    {/* Dismiss button */}
                    {rec.dismissable && onDismiss && (
                      <button 
                        onClick={() => onDismiss(rec.id)}
                        className="p-1 text-stone-400 hover:text-stone-600 dark:hover:text-stone-300 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  {/* Impact */}
                  <div className="flex items-center gap-2 mb-3">
                    <TrendingUp className="w-4 h-4 text-emerald-500" />
                    <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
                      {rec.impact}
                    </span>
                  </div>

                  {/* Reasoning (collapsed by default, shown on hover in real app) */}
                  <div className="text-xs text-stone-500 dark:text-stone-500 bg-white/50 dark:bg-stone-800/50 rounded p-2 mb-3">
                    💡 {rec.reasoning}
                  </div>

                  {/* Action button */}
                  {rec.actionLabel && (
                    <button 
                      onClick={() => onAction?.(rec)}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        rec.priority === 'high'
                          ? 'bg-blue-600 hover:bg-blue-700 text-white'
                          : 'bg-stone-100 dark:bg-stone-700 hover:bg-stone-200 dark:hover:bg-stone-600 text-stone-700 dark:text-stone-300'
                      }`}
                    >
                      {rec.actionLabel}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="mt-6 pt-4 border-t border-stone-100 dark:border-stone-700">
        <div className="flex items-center justify-between text-sm text-stone-500 dark:text-stone-400">
          <span>Updated just now</span>
          <button className="text-blue-600 dark:text-blue-400 hover:underline">
            View all insights →
          </button>
        </div>
      </div>
    </div>
  );
}
