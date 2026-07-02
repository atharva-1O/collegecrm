import { useState } from 'react'
import toast from 'react-hot-toast'
import { FiBell, FiLock, FiGlobe, FiMoon, FiSun } from 'react-icons/fi'
import { useTheme } from '../../context/ThemeContext'
import PageHeader from '../../components/common/PageHeader'
import Card, { CardHeader } from '../../components/common/Card'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import { cn } from '../../utils/helpers'

export default function SettingsPage() {
  const { darkMode, toggleTheme } = useTheme()
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
    assignments: true,
    fees: true,
    events: true,
  })

  const toggleNotif = (key) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }))
    toast.success('Settings saved')
  }

  const Toggle = ({ enabled, onChange, label, description }) => (
    <div className="flex items-center justify-between py-4 border-b border-border last:border-0">
      <div>
        <p className="font-medium text-text-primary">{label}</p>
        {description && <p className="text-sm text-text-secondary mt-0.5">{description}</p>}
      </div>
      <button
        type="button"
        onClick={onChange}
        className={cn(
          'relative w-12 h-6 rounded-full transition-colors',
          enabled ? 'bg-primary' : 'bg-gray-300 dark:bg-slate-600'
        )}
      >
        <span
          className={cn(
            'absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform',
            enabled ? 'translate-x-6' : 'translate-x-0.5'
          )}
        />
      </button>
    </div>
  )

  return (
    <div className="space-y-6 max-w-3xl">
      <PageHeader title="Settings" subtitle="Manage your preferences and account settings" />

      <Card>
        <CardHeader title="Appearance" subtitle="Customize how EduCRM looks" />
        <Toggle
          enabled={darkMode}
          onChange={toggleTheme}
          label="Dark Mode"
          description="Switch between light and dark themes"
        />
      </Card>

      <Card>
        <CardHeader title="Notifications" subtitle="Choose what you want to be notified about" />
        <Toggle enabled={notifications.email} onChange={() => toggleNotif('email')} label="Email Notifications" description="Receive updates via email" />
        <Toggle enabled={notifications.push} onChange={() => toggleNotif('push')} label="Push Notifications" description="Browser push notifications" />
        <Toggle enabled={notifications.assignments} onChange={() => toggleNotif('assignments')} label="Assignment Alerts" />
        <Toggle enabled={notifications.fees} onChange={() => toggleNotif('fees')} label="Fee Reminders" />
        <Toggle enabled={notifications.events} onChange={() => toggleNotif('events')} label="Event Updates" />
      </Card>

      <Card>
        <CardHeader title="Security" subtitle="Manage password and security settings" />
        <div className="space-y-4">
          <Input label="Current Password" type="password" icon={<FiLock />} />
          <Input label="New Password" type="password" icon={<FiLock />} />
          <Input label="Confirm Password" type="password" icon={<FiLock />} />
          <Button onClick={() => toast.success('Password updated (demo)')}>Update Password</Button>
        </div>
      </Card>

      <Card>
        <CardHeader title="Language & Region" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium">Language</label>
            <select className="w-full mt-1.5 rounded-xl border border-border bg-card px-4 py-2.5 text-sm">
              <option>English (US)</option>
              <option>English (UK)</option>
              <option>Spanish</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium">Timezone</label>
            <select className="w-full mt-1.5 rounded-xl border border-border bg-card px-4 py-2.5 text-sm">
              <option>UTC-5 (Eastern)</option>
              <option>UTC-6 (Central)</option>
              <option>UTC-8 (Pacific)</option>
            </select>
          </div>
        </div>
      </Card>
    </div>
  )
}
