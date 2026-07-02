import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi'
import { useAuth } from '../../context/AuthContext'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { email: 'admin@gmail.com', password: '123456' },
  })

  const onSubmit = async (data) => {
    setLoading(true)
    try {
      await login(data.email, data.password)
      toast.success('Welcome back!')
      navigate('/dashboard')
    } catch (err) {
      toast.error(err.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  const quickLogin = (email) => {
    login(email, '123456').then(() => {
      toast.success('Welcome back!')
      navigate('/dashboard')
    }).catch(() => toast.error('Login failed'))
  }

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-1/2 gradient-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 flex flex-col justify-center px-16 text-white">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center text-3xl font-bold mb-8">E</div>
            <h1 className="text-4xl font-bold mb-4">EduCRM</h1>
            <p className="text-xl text-blue-100 mb-8">Enterprise College Management System</p>
            <ul className="space-y-4 text-blue-100">
              <li className="flex items-center gap-3"><span className="w-2 h-2 bg-accent rounded-full" /> Complete Student Lifecycle Management</li>
              <li className="flex items-center gap-3"><span className="w-2 h-2 bg-accent rounded-full" /> Real-time Analytics & Reporting</li>
              <li className="flex items-center gap-3"><span className="w-2 h-2 bg-accent rounded-full" /> Role-based Access Control</li>
              <li className="flex items-center gap-3"><span className="w-2 h-2 bg-accent rounded-full" /> Integrated Academic Modules</li>
            </ul>
          </motion.div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 bg-background">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md"
        >
          <div className="lg:hidden text-center mb-8">
            <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center text-2xl font-bold text-white mx-auto mb-4">E</div>
            <h1 className="text-2xl font-bold text-text-primary">EduCRM</h1>
          </div>

          <div className="bg-card rounded-2xl border border-border p-8 shadow-card">
            <h2 className="text-2xl font-bold text-text-primary mb-1">Sign In</h2>
            <p className="text-sm text-text-secondary mb-6">Enter your credentials to access the portal</p>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <Input
                label="Email Address"
                type="email"
                icon={<FiMail />}
                error={errors.email?.message}
                {...register('email', { required: 'Email is required' })}
              />
              <div className="relative">
                <Input
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  icon={<FiLock />}
                  error={errors.password?.message}
                  {...register('password', { required: 'Password is required' })}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-[38px] text-text-secondary hover:text-text-primary"
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
              <Button type="submit" className="w-full" loading={loading} size="lg">
                Sign In
              </Button>
            </form>

            <div className="mt-6 pt-6 border-t border-border">
              <p className="text-xs text-text-secondary text-center mb-3">Quick demo login (password: 123456)</p>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { email: 'admin@gmail.com', label: 'Admin' },
                  { email: 'faculty@gmail.com', label: 'Faculty' },
                  { email: 'student@gmail.com', label: 'Student' },
                  { email: 'parent@gmail.com', label: 'Parent' },
                ].map((role) => (
                  <button
                    key={role.email}
                    type="button"
                    onClick={() => quickLogin(role.email)}
                    className="px-3 py-2 text-xs font-medium rounded-xl border border-border hover:border-primary hover:text-primary transition-colors"
                  >
                    {role.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
