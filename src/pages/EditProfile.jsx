import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Save, X } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useApp } from '../contexts/AppContext'

export default function EditProfile() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { profile, updateProfile } = useApp()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    full_name: '',
    class_name: '',
    section: ''
  })

  useEffect(() => {
    if (profile) {
      setFormData({
        full_name: profile.full_name || '',
        class_name: profile.class_name || '',
        section: profile.section || ''
      })
    }
  }, [profile])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSave = async () => {
    if (!formData.full_name.trim() || !formData.class_name.trim() || !formData.section.trim()) {
      alert('Please fill in all fields')
      return
    }

    try {
      setLoading(true)
      const { error } = await updateProfile(formData)
      
      if (error) {
        console.error('Profile update error:', error.message)
        alert('Failed to update profile. Please try again.')
      } else {
        navigate('/profile')
      }
    } catch (error) {
      console.error('Unexpected error:', error)
      alert('An unexpected error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = () => {
    navigate('/profile')
  }

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-500">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-white dark:bg-gray-900 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={handleCancel}
              className="btn btn-outline p-2"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <h1 className="text-lg font-semibold text-gray-900 dark:text-white">
              Edit Profile
            </h1>
            <button
              onClick={handleSave}
              disabled={loading}
              className="btn btn-primary p-2"
            >
              <Save className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="p-4">
        <div className="max-w-md mx-auto">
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
              Profile picture from Google account
            </p>
          </div>

          {/* Form */}
          <div className="space-y-6">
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

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={user.email}
                className="input bg-gray-100 dark:bg-gray-800"
                disabled
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Email cannot be changed
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3 mt-8">
            <button
              onClick={handleCancel}
              className="flex-1 btn btn-outline flex items-center justify-center space-x-2"
            >
              <X className="h-4 w-4" />
              <span>Cancel</span>
            </button>
            
            <button
              onClick={handleSave}
              disabled={loading}
              className="flex-1 btn btn-primary flex items-center justify-center space-x-2"
            >
              <Save className="h-4 w-4" />
              <span>Save Changes</span>
            </button>
          </div>

          {loading && (
            <div className="text-center mt-4">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary mx-auto mb-2"></div>
              <p className="text-sm text-gray-500">Saving changes...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

