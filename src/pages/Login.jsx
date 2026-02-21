import { useState } from 'react'
import { Chrome } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import LoadingSpinner from '../components/LoadingSpinner'

export default function Login() {
  const [loading, setLoading] = useState(false)
  const { signInWithGoogle } = useAuth()

  const handleGoogleSignIn = async () => {
    try {
      setLoading(true)
      const { error } = await signInWithGoogle()
      if (error) {
        console.error('Sign in error:', error.message)
      }
    } catch (error) {
      console.error('Unexpected error:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <LoadingSpinner />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-accent/10 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="mx-auto h-16 w-16 bg-primary rounded-2xl flex items-center justify-center mb-4">
            <Chrome className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            ClassTrack
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Attendance management for Class Representatives
          </p>
        </div>

        <div className="card">
          <div className="card-content">
            <div className="text-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Welcome to ClassTrack
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Sign in with your Google account to get started
              </p>
            </div>

            <button
              onClick={handleGoogleSignIn}
              disabled={loading}
              className="w-full btn btn-primary flex items-center justify-center space-x-2 h-12 text-base"
            >
              <Chrome className="h-5 w-5" />
              <span>Sign in with Google</span>
            </button>

            <div className="mt-6 text-center">
              <p className="text-xs text-gray-500 dark:text-gray-400">
                By signing in, you agree to use ClassTrack responsibly and in accordance with your institution's policies.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <div className="text-sm text-gray-500 dark:text-gray-400">
            <p className="mb-2">Features:</p>
            <ul className="space-y-1 text-xs">
              <li>• Digital attendance tracking</li>
              <li>• PDF export functionality</li>
              <li>• Multi-subject management</li>
              <li>• Offline capabilities</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
