import { useNavigate } from 'react-router-dom'
import { User, Edit3, LogOut, Mail, BookOpen, Users } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useApp } from '../contexts/AppContext'

export default function Profile() {
  const navigate = useNavigate()
  const { user, signOut } = useAuth()
  const { profile, students, subjects } = useApp()

  const handleSignOut = async () => {
    try {
      const { error } = await signOut()
      if (error) {
        console.error('Sign out error:', error.message)
      } else {
        navigate('/login')
      }
    } catch (error) {
      console.error('Unexpected error:', error)
    }
  }

  const handleEditProfile = () => {
    navigate('/edit-profile')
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
        <div className="px-4 py-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Profile
          </h1>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Profile Card */}
        <div className="card">
          <div className="card-content">
            <div className="flex items-center space-x-4">
              <img
                src={user.user_metadata?.avatar_url || '/default-avatar.png'}
                alt="Profile"
                className="h-16 w-16 rounded-full border-2 border-white shadow-lg"
                onError={(e) => {
                  e.target.src = '/default-avatar.png'
                }}
              />
              <div className="flex-1">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  {profile.full_name || 'User'}
                </h2>
                <p className="text-gray-600 dark:text-gray-400">
                  {profile.class_name} - {profile.section}
                </p>
              </div>
              <button
                onClick={handleEditProfile}
                className="btn btn-outline p-2"
              >
                <Edit3 className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Account Information */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Account Information
            </h3>
          </div>
          <div className="card-content space-y-4">
            <div className="flex items-center space-x-3">
              <Mail className="h-5 w-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  Email
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {user.email}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <User className="h-5 w-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  Full Name
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {profile.full_name || 'Not set'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Class Information */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Class Information
            </h3>
          </div>
          <div className="card-content space-y-4">
            <div className="flex items-center space-x-3">
              <BookOpen className="h-5 w-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  Class Name
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {profile.class_name || 'Not set'}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Users className="h-5 w-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  Section
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {profile.section || 'Not set'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 gap-4">
          <div className="card">
            <div className="card-content text-center">
              <Users className="h-8 w-8 text-primary mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {students.length}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Students
              </p>
            </div>
          </div>

          <div className="card">
            <div className="card-content text-center">
              <BookOpen className="h-8 w-8 text-accent mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {subjects.length}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Subjects
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <button
            onClick={handleEditProfile}
            className="w-full btn btn-primary flex items-center justify-center space-x-2"
          >
            <Edit3 className="h-5 w-5" />
            <span>Edit Profile</span>
          </button>
          
          <button
            onClick={handleSignOut}
            className="w-full btn btn-outline flex items-center justify-center space-x-2 text-red-600 border-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
          >
            <LogOut className="h-5 w-5" />
            <span>Sign Out</span>
          </button>
        </div>

        {/* App Version */}
        <div className="text-center">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            ClassTrack v1.0.0
          </p>
        </div>
      </div>
    </div>
  )
}

