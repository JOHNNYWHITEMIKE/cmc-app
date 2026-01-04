import { 
  Bell, 
  Mail, 
  Smartphone, 
  MessageSquare,
  Moon,
  Clock,
  Check
} from 'lucide-react';
import type { NotificationSettings, NotificationCategory, QuietHours, NotificationFrequency } from '../../../../product/sections/compliance-and-settings/types';

export interface NotificationSettingsProps {
  settings: NotificationSettings;
  onUpdateCategory?: (categoryId: string, updates: Partial<NotificationCategory>) => void;
  onUpdateQuietHours?: (quietHours: QuietHours) => void;
}

const frequencyLabels: Record<NotificationFrequency, string> = {
  realtime: 'Real-time',
  daily: 'Daily digest',
  weekly: 'Weekly digest',
  off: 'Off',
};

export function NotificationSettingsPanel({ 
  settings,
  onUpdateCategory,
  onUpdateQuietHours
}: NotificationSettingsProps) {
  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-stone-900 dark:text-stone-100">
            Notification Preferences
          </h1>
          <p className="mt-1 text-stone-600 dark:text-stone-400">
            Choose how and when you want to be notified
          </p>
        </div>

        {/* Quiet Hours */}
        <div className="bg-white dark:bg-stone-900 rounded-xl border border-stone-200 dark:border-stone-800">
          <div className="p-5 border-b border-stone-200 dark:border-stone-800">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg">
                <Moon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-100">
                  Quiet Hours
                </h2>
                <p className="text-sm text-stone-500 dark:text-stone-400">
                  Pause non-urgent notifications during these hours
                </p>
              </div>
            </div>
          </div>
          <div className="p-5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-4">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={settings.quietHours.enabled}
                    onChange={(e) => onUpdateQuietHours?.({ ...settings.quietHours, enabled: e.target.checked })}
                    className="sr-only peer" 
                  />
                  <div className="w-11 h-6 bg-stone-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-100 dark:peer-focus:ring-blue-900/30 rounded-full peer dark:bg-stone-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-0.5 after:bg-white after:border-stone-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-stone-600 peer-checked:bg-blue-600"></div>
                </label>
                <span className={`text-sm ${settings.quietHours.enabled ? 'text-stone-900 dark:text-stone-100' : 'text-stone-500 dark:text-stone-400'}`}>
                  {settings.quietHours.enabled ? 'Enabled' : 'Disabled'}
                </span>
              </div>
              
              {settings.quietHours.enabled && (
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-stone-400" />
                    <span className="text-sm text-stone-600 dark:text-stone-400">
                      {settings.quietHours.startTime} — {settings.quietHours.endTime}
                    </span>
                  </div>
                  <span className="text-xs text-stone-400 dark:text-stone-500">
                    ({settings.quietHours.timezone})
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Notification Categories */}
        <div className="bg-white dark:bg-stone-900 rounded-xl border border-stone-200 dark:border-stone-800">
          <div className="p-5 border-b border-stone-200 dark:border-stone-800">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <Bell className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
              <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-100">
                Notification Categories
              </h2>
            </div>
          </div>

          {/* Legend */}
          <div className="px-5 py-3 bg-stone-50 dark:bg-stone-800/50 border-b border-stone-200 dark:border-stone-800">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-stone-500 dark:text-stone-400">Category</span>
              <div className="flex items-center gap-8">
                <div className="w-20 text-center">
                  <Mail className="w-4 h-4 text-stone-400 mx-auto" />
                  <span className="text-xs text-stone-500 dark:text-stone-400">Email</span>
                </div>
                <div className="w-20 text-center">
                  <Smartphone className="w-4 h-4 text-stone-400 mx-auto" />
                  <span className="text-xs text-stone-500 dark:text-stone-400">Push</span>
                </div>
                <div className="w-20 text-center">
                  <MessageSquare className="w-4 h-4 text-stone-400 mx-auto" />
                  <span className="text-xs text-stone-500 dark:text-stone-400">SMS</span>
                </div>
              </div>
            </div>
          </div>

          <div className="divide-y divide-stone-200 dark:divide-stone-800">
            {settings.categories.map((category) => (
              <CategoryRow 
                key={category.id}
                category={category}
                onUpdate={(updates) => onUpdateCategory?.(category.id, updates)}
              />
            ))}
          </div>
        </div>

        {/* Email Digest Time */}
        {settings.emailDigestTime && (
          <div className="bg-white dark:bg-stone-900 rounded-xl border border-stone-200 dark:border-stone-800 p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-lg">
                  <Mail className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                </div>
                <div>
                  <h3 className="font-medium text-stone-900 dark:text-stone-100">Email Digest Time</h3>
                  <p className="text-sm text-stone-500 dark:text-stone-400">
                    Daily and weekly digests will be sent at this time
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-stone-400" />
                <span className="text-sm font-medium text-stone-900 dark:text-stone-100">
                  {settings.emailDigestTime}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function CategoryRow({ 
  category, 
  onUpdate 
}: { 
  category: NotificationCategory; 
  onUpdate: (updates: Partial<NotificationCategory>) => void;
}) {
  return (
    <div className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-stone-900 dark:text-stone-100">{category.name}</h3>
          <p className="text-sm text-stone-500 dark:text-stone-400 mt-0.5">{category.description}</p>
          
          {/* Frequency selector */}
          <div className="mt-3">
            <select 
              value={category.frequency}
              onChange={(e) => onUpdate({ frequency: e.target.value as NotificationFrequency })}
              className="text-xs bg-stone-100 dark:bg-stone-800 border-0 rounded-lg px-2 py-1 text-stone-600 dark:text-stone-400 cursor-pointer hover:bg-stone-200 dark:hover:bg-stone-700 transition-colors"
            >
              {Object.entries(frequencyLabels).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center gap-8 shrink-0">
          {/* Email */}
          <ChannelToggle 
            checked={category.channels.email}
            onChange={(checked) => onUpdate({ channels: { ...category.channels, email: checked } })}
          />
          
          {/* Push */}
          <ChannelToggle 
            checked={category.channels.push}
            onChange={(checked) => onUpdate({ channels: { ...category.channels, push: checked } })}
          />
          
          {/* SMS */}
          <ChannelToggle 
            checked={category.channels.sms}
            onChange={(checked) => onUpdate({ channels: { ...category.channels, sms: checked } })}
          />
        </div>
      </div>
    </div>
  );
}

function ChannelToggle({ checked, onChange }: { checked: boolean; onChange: (checked: boolean) => void }) {
  return (
    <button 
      onClick={() => onChange(!checked)}
      className={`w-20 h-8 rounded-lg flex items-center justify-center transition-colors ${
        checked 
          ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' 
          : 'bg-stone-100 dark:bg-stone-800 text-stone-400 dark:text-stone-500'
      }`}
    >
      {checked && <Check className="w-4 h-4" />}
    </button>
  );
}

export default NotificationSettingsPanel;
