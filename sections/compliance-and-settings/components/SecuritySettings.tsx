import { 
  Shield, 
  Smartphone, 
  Key, 
  Monitor, 
  Clock,
  Copy,
  Trash2,
  Plus,
  RefreshCw,
  LogOut,
  CheckCircle
} from 'lucide-react';
import type { SecuritySettings, ActiveSession, ApiKey, SecurityEvent } from '../../../../product/sections/compliance-and-settings/types';

export interface SecuritySettingsProps {
  settings: SecuritySettings;
  onToggle2FA?: (enabled: boolean) => void;
  onRevokeSession?: (sessionId: string) => void;
  onCreateApiKey?: () => void;
  onRevokeApiKey?: (keyId: string) => void;
  onGenerateBackupCodes?: () => void;
}

const eventTypeConfig: Record<SecurityEvent['type'], { label: string; className: string }> = {
  login: { label: 'Login', className: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300' },
  logout: { label: 'Logout', className: 'bg-stone-100 text-stone-700 dark:bg-stone-800 dark:text-stone-300' },
  password_change: { label: 'Password Changed', className: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300' },
  '2fa_enabled': { label: '2FA Enabled', className: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300' },
  '2fa_disabled': { label: '2FA Disabled', className: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300' },
  api_key_created: { label: 'API Key Created', className: 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300' },
  suspicious_activity: { label: 'Suspicious', className: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300' },
};

export function SecuritySettingsPanel({ 
  settings, 
  onToggle2FA,
  onRevokeSession,
  onCreateApiKey,
  onRevokeApiKey,
  onGenerateBackupCodes
}: SecuritySettingsProps) {
  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-stone-900 dark:text-stone-100">
            Security Settings
          </h1>
          <p className="mt-1 text-stone-600 dark:text-stone-400">
            Manage your account security and access controls
          </p>
        </div>

        {/* Two-Factor Authentication */}
        <div className="bg-white dark:bg-stone-900 rounded-xl border border-stone-200 dark:border-stone-800">
          <div className="p-5 border-b border-stone-200 dark:border-stone-800">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg">
                <Shield className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-100">
                Two-Factor Authentication
              </h2>
            </div>
          </div>
          <div className="p-5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${settings.twoFactor.isEnabled ? 'bg-emerald-500' : 'bg-stone-300 dark:bg-stone-600'}`} />
                <div>
                  <p className="font-medium text-stone-900 dark:text-stone-100">
                    {settings.twoFactor.isEnabled ? 'Enabled' : 'Disabled'}
                  </p>
                  {settings.twoFactor.isEnabled && (
                    <p className="text-sm text-stone-500 dark:text-stone-400">
                      Using {settings.twoFactor.method === 'authenticator' ? 'Authenticator App' : settings.twoFactor.method.toUpperCase()}
                    </p>
                  )}
                </div>
              </div>
              <button 
                onClick={() => onToggle2FA?.(!settings.twoFactor.isEnabled)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  settings.twoFactor.isEnabled 
                    ? 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                {settings.twoFactor.isEnabled ? 'Disable 2FA' : 'Enable 2FA'}
              </button>
            </div>

            {settings.twoFactor.isEnabled && (
              <div className="mt-4 pt-4 border-t border-stone-200 dark:border-stone-800">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-stone-700 dark:text-stone-300">Backup Codes</p>
                    <p className="text-sm text-stone-500 dark:text-stone-400">
                      {settings.twoFactor.backupCodesRemaining} remaining
                    </p>
                  </div>
                  <button 
                    onClick={onGenerateBackupCodes}
                    className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/30 rounded-lg transition-colors"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Generate New
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Active Sessions */}
        <div className="bg-white dark:bg-stone-900 rounded-xl border border-stone-200 dark:border-stone-800">
          <div className="p-5 border-b border-stone-200 dark:border-stone-800">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <Monitor className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
              <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-100">
                Active Sessions
              </h2>
            </div>
          </div>
          <div className="divide-y divide-stone-200 dark:divide-stone-800">
            {settings.sessions.map((session) => (
              <SessionRow 
                key={session.id} 
                session={session} 
                onRevoke={() => onRevokeSession?.(session.id)} 
              />
            ))}
          </div>
        </div>

        {/* API Keys */}
        <div className="bg-white dark:bg-stone-900 rounded-xl border border-stone-200 dark:border-stone-800">
          <div className="p-5 border-b border-stone-200 dark:border-stone-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                <Key className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
              <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-100">
                API Keys
              </h2>
            </div>
            <button 
              onClick={onCreateApiKey}
              className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
              Create Key
            </button>
          </div>
          <div className="divide-y divide-stone-200 dark:divide-stone-800">
            {settings.apiKeys.map((key) => (
              <ApiKeyRow 
                key={key.id} 
                apiKey={key} 
                onRevoke={() => onRevokeApiKey?.(key.id)} 
              />
            ))}
          </div>
        </div>

        {/* Security Events */}
        <div className="bg-white dark:bg-stone-900 rounded-xl border border-stone-200 dark:border-stone-800">
          <div className="p-5 border-b border-stone-200 dark:border-stone-800">
            <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-100">
              Recent Security Events
            </h2>
          </div>
          <div className="divide-y divide-stone-200 dark:divide-stone-800">
            {settings.recentEvents.map((event) => (
              <div key={event.id} className="p-4 flex items-start gap-4">
                <span className={`shrink-0 px-2 py-0.5 rounded-full text-xs font-medium ${eventTypeConfig[event.type].className}`}>
                  {eventTypeConfig[event.type].label}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-stone-900 dark:text-stone-100">{event.description}</p>
                  <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
                    {event.location} • {event.ipAddress}
                  </p>
                </div>
                <span className="text-xs text-stone-400 dark:text-stone-500 shrink-0">
                  {new Date(event.timestamp).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SessionRow({ session, onRevoke }: { session: ActiveSession; onRevoke: () => void }) {
  return (
    <div className="p-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-stone-100 dark:bg-stone-800 rounded-lg">
          {session.device.toLowerCase().includes('iphone') || session.device.toLowerCase().includes('android') ? (
            <Smartphone className="w-5 h-5 text-stone-600 dark:text-stone-400" />
          ) : (
            <Monitor className="w-5 h-5 text-stone-600 dark:text-stone-400" />
          )}
        </div>
        <div>
          <div className="flex items-center gap-2">
            <p className="font-medium text-stone-900 dark:text-stone-100">{session.device}</p>
            {session.isCurrent && (
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 text-xs font-medium rounded">
                <CheckCircle className="w-3 h-3" />
                Current
              </span>
            )}
          </div>
          <p className="text-sm text-stone-500 dark:text-stone-400">
            {session.browser} • {session.location}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="text-right hidden sm:block">
          <p className="text-xs text-stone-500 dark:text-stone-400">
            <Clock className="w-3 h-3 inline mr-1" />
            {new Date(session.lastActive).toLocaleDateString()}
          </p>
          <p className="text-xs text-stone-400 dark:text-stone-500">{session.ipAddress}</p>
        </div>
        {!session.isCurrent && (
          <button 
            onClick={onRevoke}
            className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}

function ApiKeyRow({ apiKey, onRevoke }: { apiKey: ApiKey; onRevoke: () => void }) {
  return (
    <div className="p-4">
      <div className="flex items-start justify-between mb-2">
        <div>
          <p className="font-medium text-stone-900 dark:text-stone-100">{apiKey.name}</p>
          <div className="flex items-center gap-2 mt-1">
            <code className="text-xs bg-stone-100 dark:bg-stone-800 px-2 py-0.5 rounded font-mono text-stone-600 dark:text-stone-400">
              {apiKey.prefix}•••••••••
            </code>
            <button className="p-1 text-stone-400 hover:text-stone-600 dark:hover:text-stone-300 transition-colors">
              <Copy className="w-3 h-3" />
            </button>
          </div>
        </div>
        <button 
          onClick={onRevoke}
          className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
      <div className="flex flex-wrap gap-1 mt-2">
        {apiKey.scopes.map((scope) => (
          <span 
            key={scope}
            className="px-2 py-0.5 bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400 text-xs rounded"
          >
            {scope}
          </span>
        ))}
      </div>
      <p className="text-xs text-stone-400 dark:text-stone-500 mt-2">
        Created {new Date(apiKey.createdAt).toLocaleDateString()}
        {apiKey.lastUsedAt && ` • Last used ${new Date(apiKey.lastUsedAt).toLocaleDateString()}`}
      </p>
    </div>
  );
}

export default SecuritySettingsPanel;
