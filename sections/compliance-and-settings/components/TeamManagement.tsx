import { 
  Users, 
  Mail, 
  Crown,
  Shield,
  Eye,
  DollarSign,
  MoreVertical,
  UserPlus,
  XCircle,
  RefreshCw
} from 'lucide-react';
import type { TeamMember, TeamInvite, TeamActivityLog, TeamRole } from '../../../../product/sections/compliance-and-settings/types';

export interface TeamManagementProps {
  members: TeamMember[];
  invites: TeamInvite[];
  activityLog: TeamActivityLog[];
  onInviteMember?: () => void;
  onChangeRole?: (memberId: string, role: TeamRole) => void;
  onRemoveMember?: (memberId: string) => void;
  onResendInvite?: (inviteId: string) => void;
  onCancelInvite?: (inviteId: string) => void;
}

const roleConfig: Record<TeamRole, { label: string; icon: typeof Crown; className: string }> = {
  owner: { label: 'Owner', icon: Crown, className: 'text-amber-600 dark:text-amber-400 bg-amber-100 dark:bg-amber-900/30' },
  admin: { label: 'Admin', icon: Shield, className: 'text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-900/30' },
  finance: { label: 'Finance', icon: DollarSign, className: 'text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/30' },
  viewer: { label: 'Viewer', icon: Eye, className: 'text-stone-600 dark:text-stone-400 bg-stone-100 dark:bg-stone-800' },
};

export function TeamManagement({ 
  members, 
  invites, 
  activityLog,
  onInviteMember,
  onChangeRole,
  onRemoveMember,
  onResendInvite,
  onCancelInvite
}: TeamManagementProps) {
  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-semibold text-stone-900 dark:text-stone-100">
              Team Management
            </h1>
            <p className="mt-1 text-stone-600 dark:text-stone-400">
              Manage team members and permissions
            </p>
          </div>
          <button 
            onClick={onInviteMember}
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            <UserPlus className="w-4 h-4" />
            Invite Member
          </button>
        </div>

        {/* Role Legend */}
        <div className="bg-white dark:bg-stone-900 rounded-xl border border-stone-200 dark:border-stone-800 p-4">
          <h3 className="text-sm font-medium text-stone-700 dark:text-stone-300 mb-3">Role Permissions</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {Object.entries(roleConfig).map(([role, config]) => {
              const Icon = config.icon;
              return (
                <div key={role} className="flex items-center gap-2">
                  <div className={`p-1.5 rounded-lg ${config.className}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-sm text-stone-600 dark:text-stone-400">{config.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Team Members */}
        <div className="bg-white dark:bg-stone-900 rounded-xl border border-stone-200 dark:border-stone-800">
          <div className="p-5 border-b border-stone-200 dark:border-stone-800">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <Users className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-100">
                  Team Members
                </h2>
                <p className="text-sm text-stone-500 dark:text-stone-400">{members.length} members</p>
              </div>
            </div>
          </div>
          <div className="divide-y divide-stone-200 dark:divide-stone-800">
            {members.map((member) => (
              <MemberRow 
                key={member.id} 
                member={member} 
                onChangeRole={(role) => onChangeRole?.(member.id, role)}
                onRemove={() => onRemoveMember?.(member.id)}
              />
            ))}
          </div>
        </div>

        {/* Pending Invites */}
        {invites.length > 0 && (
          <div className="bg-white dark:bg-stone-900 rounded-xl border border-stone-200 dark:border-stone-800">
            <div className="p-5 border-b border-stone-200 dark:border-stone-800">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-lg">
                  <Mail className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-100">
                    Pending Invites
                  </h2>
                  <p className="text-sm text-stone-500 dark:text-stone-400">{invites.length} pending</p>
                </div>
              </div>
            </div>
            <div className="divide-y divide-stone-200 dark:divide-stone-800">
              {invites.map((invite) => (
                <InviteRow 
                  key={invite.id} 
                  invite={invite} 
                  onResend={() => onResendInvite?.(invite.id)}
                  onCancel={() => onCancelInvite?.(invite.id)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Activity Log */}
        <div className="bg-white dark:bg-stone-900 rounded-xl border border-stone-200 dark:border-stone-800">
          <div className="p-5 border-b border-stone-200 dark:border-stone-800">
            <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-100">
              Activity Log
            </h2>
          </div>
          <div className="divide-y divide-stone-200 dark:divide-stone-800">
            {activityLog.map((log) => (
              <div key={log.id} className="p-4 flex items-start gap-3">
                <div className="w-8 h-8 shrink-0 bg-stone-100 dark:bg-stone-800 rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-stone-600 dark:text-stone-400">
                    {log.memberName.charAt(0)}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-stone-900 dark:text-stone-100">
                    <span className="font-medium">{log.memberName}</span>
                    {' '}{log.action}
                  </p>
                  {log.details && (
                    <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">{log.details}</p>
                  )}
                </div>
                <span className="text-xs text-stone-400 dark:text-stone-500 shrink-0">
                  {new Date(log.timestamp).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MemberRow({ 
  member, 
  onChangeRole, 
  onRemove 
}: { 
  member: TeamMember; 
  onChangeRole: (role: TeamRole) => void;
  onRemove: () => void;
}) {
  void onChangeRole; // Used for role change dropdown (future implementation)
  const role = roleConfig[member.role];
  const RoleIcon = role.icon;

  return (
    <div className="p-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-linear-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
          {member.avatarUrl ? (
            <img src={member.avatarUrl} alt={member.name} className="w-full h-full rounded-full object-cover" />
          ) : (
            <span className="text-sm font-medium text-white">
              {member.name?.charAt(0) || member.email.charAt(0).toUpperCase()}
            </span>
          )}
        </div>
        <div>
          <div className="flex items-center gap-2">
            <p className="font-medium text-stone-900 dark:text-stone-100">
              {member.name || member.email}
            </p>
            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${role.className}`}>
              <RoleIcon className="w-3 h-3" />
              {role.label}
            </span>
          </div>
          <p className="text-sm text-stone-500 dark:text-stone-400">{member.email}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        {member.lastActiveAt && (
          <span className="hidden sm:block text-xs text-stone-400 dark:text-stone-500">
            Active {new Date(member.lastActiveAt).toLocaleDateString()}
          </span>
        )}
        {member.role !== 'owner' && (
          <div className="relative group">
            <button 
              onClick={() => onRemove()}
              className="p-2 text-stone-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg transition-colors"
              title="Remove member"
            >
              <MoreVertical className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function InviteRow({ 
  invite, 
  onResend, 
  onCancel 
}: { 
  invite: TeamInvite; 
  onResend: () => void;
  onCancel: () => void;
}) {
  const role = roleConfig[invite.role];
  const RoleIcon = role.icon;
  const isExpired = new Date(invite.expiresAt) < new Date();

  return (
    <div className="p-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-stone-100 dark:bg-stone-800 rounded-full flex items-center justify-center">
          <Mail className="w-5 h-5 text-stone-400" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <p className="font-medium text-stone-900 dark:text-stone-100">{invite.email}</p>
            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${role.className}`}>
              <RoleIcon className="w-3 h-3" />
              {role.label}
            </span>
          </div>
          <p className="text-sm text-stone-500 dark:text-stone-400">
            Invited by {invite.invitedBy} • {isExpired ? 'Expired' : `Expires ${new Date(invite.expiresAt).toLocaleDateString()}`}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button 
          onClick={onResend}
          className="inline-flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/30 rounded-lg transition-colors"
        >
          <RefreshCw className="w-3 h-3" />
          Resend
        </button>
        <button 
          onClick={onCancel}
          className="p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg transition-colors"
        >
          <XCircle className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export default TeamManagement;
