import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { User, ArrowRight } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useApp } from '../contexts/AppContext'

export default function ProfileSetup() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { updateProfile } = useApp()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    full_name: '',
    class_name: '',
    section: ''
  })

  useEffect(() => {
    if (user?.user_metadata?.setup_complete) {
      navigate('/home')
    }
  }, [user, navigate])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.full_name || !formData.class_name || !formData.section) {
      alert('Please fill in all fields')
      return
    }

    try {
      setLoading(true)
      const { error } = await updateProfile({
        full_name: formData.full_name,
        class_name: formData.class_name,
        section: formData.section,
        setup_complete: false
      })

      if (error) {
        console.error('Profile update error:', error.message)
        alert('Failed to save profile. Please try again.')
      } else {
        navigate('/excel-upload')
      }
    } catch (error) {
      console.error('Unexpected error:', error)
      alert('An unexpected error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (!user) {
    return <div>Loading...</div>
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="mx-auto h-16 w-16 bg-primary rounded-2xl flex items-center justify-center mb-4">
            <User className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Complete Your Profile
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Let's set up your account for ClassTrack
          </p>
        </div>

        {/* Profile Picture */}
        <div className="text-center mb-6">
          <img
            src={user.user_metadata?.avatar_url || '/default-avatar.png'}
            alt="Profile"
            className="mx-auto h-20 w-20 rounded-full border-4 border-white shadow-lg"
            onError={(e) => {
              e.target.src = '/default-avatar.png'
            }}
          />
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            {user.email}
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-2">
            <div className="w-3 h-3 bg-primary rounded-full"></div>
            <div className="w-8 h-1 bg-gray-200 dark:bg-gray-700 rounded"></div>
            <div className="w-3 h-3 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
            <div className="w-8 h-1 bg-gray-200 dark:bg-gray-700 rounded"></div>
            <div className="w-3 h-3 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
          </div>
          <p className="text-center text-xs text-gray-500 dark:text-gray-400 mt-2">
            Step 1 of 3
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="full_name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Full Name *
            </label>
            <input
              type="text"
              id="full_name"
              name="full_name"
              value={formData.full_name}
              onChange={handleInputChange}
              className="input"
              placeholder="Enter your full name"
              required
            />
          </div>

          <div>
            <label htmlFor="class_name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Class Name *
            </label>
            <input
              type="text"
              id="class_name"
              name="class_name"
              value={formData.class_name}
              onChange={handleInputChange}
              className="input"
              placeholder="e.g., B.Tech CSE, MBA, B.Com"
              required
            />
          </div>

          <div>
            <label htmlFor="section" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Section *
            </label>
            <input
              type="text"
              id="section"
              name="section"
              value={formData.section}
              onChange={handleInputChange}
              className="input"
              placeholder="e.g., A, B, 1, 2"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn btn-primary flex items-center justify-center space-x-2 h-12"
          >
            <span>Continue</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            This information will be used to personalize your ClassTrack experience.
          </p>
        </div>
      </div>
    </div>
  )
}
