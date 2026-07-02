import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { FiMail, FiPhone, FiMapPin, FiUser } from 'react-icons/fi'
import { useAuth } from '../../context/AuthContext'
import PageHeader from '../../components/common/PageHeader'
import Card, { CardHeader } from '../../components/common/Card'
import Avatar from '../../components/common/Avatar'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import Badge from '../../components/common/Badge'
import { ROLE_LABELS } from '../../utils/constants'

export default function ProfilePage() {
  const { user, updateProfile } = useAuth()
  const { register, handleSubmit } = useForm({
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      phone: '+1 (555) 123-4567',
      address: '123 Campus Drive, University City',
    },
  })

  const onSubmit = (data) => {
    updateProfile(data)
    toast.success('Profile updated successfully')
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <PageHeader title="My Profile" subtitle="Manage your personal information" />

      <Card>
        <div className="flex flex-col sm:flex-row items-center gap-6 mb-8">
          <Avatar name={user?.name} size="xl" />
          <div className="text-center sm:text-left">
            <h2 className="text-xl font-bold text-text-primary">{user?.name}</h2>
            <p className="text-text-secondary">{user?.email}</p>
            <Badge variant="primary" className="mt-2">{ROLE_LABELS[user?.role]}</Badge>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Full Name" icon={<FiUser />} {...register('name')} />
            <Input label="Email" type="email" icon={<FiMail />} {...register('email')} disabled />
            <Input label="Phone" icon={<FiPhone />} {...register('phone')} />
            <Input label="Address" icon={<FiMapPin />} {...register('address')} />
          </div>
          <div className="flex justify-end pt-4">
            <Button type="submit">Save Changes</Button>
          </div>
        </form>
      </Card>

      <Card>
        <CardHeader title="Account Information" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-background">
            <p className="text-xs text-text-secondary uppercase">Role</p>
            <p className="font-medium mt-1">{ROLE_LABELS[user?.role]}</p>
          </div>
          <div className="p-4 rounded-xl bg-background">
            <p className="text-xs text-text-secondary uppercase">Department</p>
            <p className="font-medium mt-1">{user?.department || 'N/A'}</p>
          </div>
          <div className="p-4 rounded-xl bg-background">
            <p className="text-xs text-text-secondary uppercase">Member Since</p>
            <p className="font-medium mt-1">January 2024</p>
          </div>
          <div className="p-4 rounded-xl bg-background">
            <p className="text-xs text-text-secondary uppercase">Last Login</p>
            <p className="font-medium mt-1">Today</p>
          </div>
        </div>
      </Card>
    </div>
  )
}
