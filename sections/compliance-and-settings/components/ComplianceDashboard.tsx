import { 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  FileText,
  Upload,
  ChevronRight,
  Calendar
} from 'lucide-react';
import type { ComplianceOverview, ComplianceDocument, ComplianceRequirement } from '../../../../product/sections/compliance-and-settings/types';

export interface ComplianceDashboardProps {
  overview: ComplianceOverview;
  documents: ComplianceDocument[];
  onUploadDocument?: (requirementId: string) => void;
  onViewRequirement?: (requirementId: string) => void;
}

const statusConfig = {
  compliant: { 
    label: 'Compliant', 
    icon: CheckCircle, 
    className: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30' 
  },
  'action-needed': { 
    label: 'Action Needed', 
    icon: AlertTriangle, 
    className: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/30' 
  },
  pending: { 
    label: 'Pending', 
    icon: Clock, 
    className: 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/30' 
  },
  expired: { 
    label: 'Expired', 
    icon: AlertTriangle, 
    className: 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/30' 
  },
};

const docStatusConfig = {
  pending: { label: 'Pending Review', className: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300' },
  verified: { label: 'Verified', className: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300' },
  rejected: { label: 'Rejected', className: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300' },
  expired: { label: 'Expired', className: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300' },
};

export function ComplianceDashboard({ 
  overview, 
  documents, 
  onUploadDocument,
  onViewRequirement 
}: ComplianceDashboardProps) {
  const StatusIcon = statusConfig[overview.overallStatus].icon;

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-semibold text-stone-900 dark:text-stone-100">
              Compliance & Settings
            </h1>
            <p className="mt-1 text-stone-600 dark:text-stone-400">
              Manage compliance requirements and account settings
            </p>
          </div>
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${statusConfig[overview.overallStatus].className}`}>
            <StatusIcon className="w-5 h-5" />
            <span className="font-medium">{statusConfig[overview.overallStatus].label}</span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white dark:bg-stone-900 rounded-xl p-5 border border-stone-200 dark:border-stone-800">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <p className="text-sm text-stone-500 dark:text-stone-400">Action Items</p>
                <p className="text-2xl font-bold text-stone-900 dark:text-stone-100">
                  {overview.actionItemsCount}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-stone-900 rounded-xl p-5 border border-stone-200 dark:border-stone-800">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-sm text-stone-500 dark:text-stone-400">Pending Verifications</p>
                <p className="text-2xl font-bold text-stone-900 dark:text-stone-100">
                  {overview.pendingVerifications}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-stone-900 rounded-xl p-5 border border-stone-200 dark:border-stone-800">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg">
                <Shield className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div>
                <p className="text-sm text-stone-500 dark:text-stone-400">Methods Compliant</p>
                <p className="text-2xl font-bold text-stone-900 dark:text-stone-100">
                  {overview.methodCompliance.filter(m => m.status === 'compliant').length}/{overview.methodCompliance.length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Upcoming Deadlines */}
        {overview.upcomingDeadlines.length > 0 && (
          <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/50 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-amber-600 dark:text-amber-400 mt-0.5 shrink-0" />
              <div>
                <h3 className="font-medium text-amber-900 dark:text-amber-100">Upcoming Deadlines</h3>
                <ul className="mt-2 space-y-1">
                  {overview.upcomingDeadlines.map((deadline, idx) => (
                    <li key={idx} className="text-sm text-amber-800 dark:text-amber-200">
                      <span className="font-medium">{deadline.requirement}</span>
                      <span className="text-amber-600 dark:text-amber-400"> — Due {new Date(deadline.deadline).toLocaleDateString()}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Method Compliance */}
        <div className="bg-white dark:bg-stone-900 rounded-xl border border-stone-200 dark:border-stone-800">
          <div className="p-5 border-b border-stone-200 dark:border-stone-800">
            <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-100">
              Payment Method Compliance
            </h2>
          </div>
          <div className="divide-y divide-stone-200 dark:divide-stone-800">
            {overview.methodCompliance.map((method) => {
              const methodStatus = statusConfig[method.status];
              const MethodIcon = methodStatus.icon;
              return (
                <div key={method.paymentMethodId} className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className="font-medium text-stone-900 dark:text-stone-100">
                        {method.paymentMethodName}
                      </span>
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${methodStatus.className}`}>
                        <MethodIcon className="w-3 h-3" />
                        {methodStatus.label}
                      </span>
                    </div>
                    <span className="text-sm text-stone-500 dark:text-stone-400">
                      {method.completedCount}/{method.totalCount} requirements
                    </span>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="h-2 bg-stone-100 dark:bg-stone-800 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all ${
                        method.status === 'compliant' 
                          ? 'bg-emerald-500' 
                          : 'bg-amber-500'
                      }`}
                      style={{ width: `${(method.completedCount / method.totalCount) * 100}%` }}
                    />
                  </div>

                  {/* Pending Requirements */}
                  {method.requirements.filter(r => r.status !== 'verified').length > 0 && (
                    <div className="mt-4 space-y-2">
                      {method.requirements
                        .filter(r => r.status !== 'verified')
                        .map((req) => (
                          <RequirementRow 
                            key={req.id} 
                            requirement={req} 
                            onUpload={() => onUploadDocument?.(req.id)}
                            onView={() => onViewRequirement?.(req.id)}
                          />
                        ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Documents */}
        <div className="bg-white dark:bg-stone-900 rounded-xl border border-stone-200 dark:border-stone-800">
          <div className="p-5 border-b border-stone-200 dark:border-stone-800 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-100">
              Documents
            </h2>
            <button className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/30 rounded-lg transition-colors">
              <Upload className="w-4 h-4" />
              Upload
            </button>
          </div>
          <div className="divide-y divide-stone-200 dark:divide-stone-800">
            {documents.map((doc) => (
              <div key={doc.id} className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-stone-100 dark:bg-stone-800 rounded-lg">
                    <FileText className="w-5 h-5 text-stone-600 dark:text-stone-400" />
                  </div>
                  <div>
                    <p className="font-medium text-stone-900 dark:text-stone-100">{doc.type}</p>
                    <p className="text-sm text-stone-500 dark:text-stone-400">
                      {doc.fileName} • Uploaded {new Date(doc.uploadedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${docStatusConfig[doc.status].className}`}>
                  {docStatusConfig[doc.status].label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function RequirementRow({ 
  requirement, 
  onUpload, 
  onView 
}: { 
  requirement: ComplianceRequirement; 
  onUpload?: () => void;
  onView?: () => void;
}) {
  return (
    <div className="flex items-center justify-between p-3 bg-stone-50 dark:bg-stone-800/50 rounded-lg">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 flex items-center justify-center bg-amber-100 dark:bg-amber-900/30 rounded-full">
          <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
        </div>
        <div>
          <p className="font-medium text-stone-900 dark:text-stone-100 text-sm">
            {requirement.title}
          </p>
          {requirement.deadline && (
            <p className="text-xs text-stone-500 dark:text-stone-400">
              Due {new Date(requirement.deadline).toLocaleDateString()}
            </p>
          )}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button 
          onClick={onUpload}
          className="inline-flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
        >
          <Upload className="w-3 h-3" />
          Upload
        </button>
        <button 
          onClick={onView}
          className="p-1.5 text-stone-400 hover:text-stone-600 dark:hover:text-stone-300 transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export default ComplianceDashboard;
