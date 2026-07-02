import { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import { FiLock } from 'react-icons/fi'
import { useTheme } from '../../context/ThemeContext'
import { STORAGE_KEYS } from '../../utils/constants'
import PageHeader from '../../components/common/PageHeader'
import Card, { CardHeader } from '../../components/common/Card'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import { cn } from '../../utils/helpers'

const DEFAULT_SETTINGS = {
  email: true,
  push: true,
  assignments: true,
  fees: true,
  events: true,
  language: 'en-IN',
  timezone: 'Asia/Kolkata',
}

export default function SettingsPage() {
  const { darkMode, toggleTheme } = useTheme()
  const [notifications, setNotifications] = useState(DEFAULT_SETTINGS)
  const [passwords, setPasswords] = useState({ current: '', newPass: '', confirm: '' })

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.SETTINGS)
    if (saved) {
      try {
        setNotifications({ ...DEFAULT_SETTINGS, ...JSON.parse(saved) })
      } catch { /* ignore */ }
    }
  }, [])

  const saveSettings = (updates) => {
    const next = { ...notifications, ...updates }
    setNotifications(next)
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(next))
    toast.success('Settings saved')
  }

  const toggleNotif = (key) => saveSettings({ [key]: !notifications[key] })

  const handlePasswordUpdate = () => {
    if (!passwords.current || !passwords.newPass) {
      toast.error('Please fill in all password fields')
      return
    }
    if (passwords.newPass !== passwords.confirm) {
      toast.error('New passwords do not match')
      return
    }
    if (passwords.newPass.length < 6) {
      toast.error('Password must be at least 6 characters')
      return
    }
    toast.success('Password updated successfully')
    setPasswords({ current: '', newPass: '', confirm: '' })
  }

  const handleLanguageChange = (e) => saveSettings({ language: e.target.value })

  const handleTimezoneChange = (e) => saveSettings({ timezone: e.target.value })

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
          enabled ? 'bg-primary' : 'bg-slate-300 dark:bg-slate-600'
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
          onChange={() => { toggleTheme(); toast.success('Theme updated') }}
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
          <Input
            label="Current Password"
            type="password"
            icon={<FiLock />}
            value={passwords.current}
            onChange={(e) => setPasswords((p) => ({ ...p, current: e.target.value }))}
          />
          <Input
            label="New Password"
            type="password"
            icon={<FiLock />}
            value={passwords.newPass}
            onChange={(e) => setPasswords((p) => ({ ...p, newPass: e.target.value }))}
          />
          <Input
            label="Confirm Password"
            type="password"
            icon={<FiLock />}
            value={passwords.confirm}
            onChange={(e) => setPasswords((p) => ({ ...p, confirm: e.target.value }))}
          />
          <Button onClick={handlePasswordUpdate}>Update Password</Button>
        </div>
      </Card>

      <Card>
        <CardHeader title="Language & Region" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-text-primary">Language</label>
            <select
              value={notifications.language}
              onChange={handleLanguageChange}
              className="w-full mt-1.5 rounded-xl border border-border bg-card px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            >
              <option value="en-IN">English (India)</option>
              <option value="hi-IN">Hindi (India)</option>
              <option value="mr-IN">Marathi (India)</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-text-primary">Timezone</label>
            <select
              value={notifications.timezone}
              onChange={handleTimezoneChange}
              className="w-full mt-1.5 rounded-xl border border-border bg-card px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            >
              <option value="Asia/Kolkata">IST – India Standard Time (UTC+5:30)</option>
              <option value="Asia/Dubai">GST – Gulf Standard Time (UTC+4)</option>
              <option value="UTC">UTC – Coordinated Universal Time</option>
            </select>
          </div>
        </div>
        <p className="text-xs text-text-secondary mt-3">
          Current timezone: {notifications.timezone === 'Asia/Kolkata' ? 'Indian Standard Time (IST)' : notifications.timezone}
        </p>
      </Card>
    </div>
  )
}
