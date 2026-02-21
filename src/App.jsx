import React, { useState, useEffect } from 'react'
import { Chrome, User, BookOpen, Users, Settings, Home, Moon, Sun, ArrowLeft } from 'lucide-react'

function App() {
  const [currentPage, setCurrentPage] = useState('login')
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [theme, setTheme] = useState('light')

  // Mock data for development
  const mockStudents = [
    { id: 1, name: 'John Doe', roll_number: 'R001' },
    { id: 2, name: 'Jane Smith', roll_number: 'R002' },
    { id: 3, name: 'Mike Johnson', roll_number: 'R003' },
    { id: 4, name: 'Sarah Wilson', roll_number: 'R004' },
    { id: 5, name: 'David Brown', roll_number: 'R005' }
  ]

  const mockSubjects = [
    { id: 1, name: 'Mathematics' },
    { id: 2, name: 'Physics' },
    { id: 3, name: 'Chemistry' },
    { id: 4, name: 'Computer Science' },
    { id: 5, name: 'English' }
  ]

  const handleLogin = () => {
    setUser({ id: '1', email: 'test@example.com', name: 'Test User' })
    setCurrentPage('profile-setup')
  }

  const handleProfileSetup = () => {
    setProfile({ full_name: 'Test User', class_name: 'B.Tech CSE', section: 'A' })
    setCurrentPage('home')
  }

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
    document.documentElement.classList.toggle('dark', newTheme === 'dark')
  }

  // Load theme from localStorage on app start
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light'
    setTheme(savedTheme)
    document.documentElement.classList.toggle('dark', savedTheme === 'dark')
  }, [])

  const renderLogin = () => (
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
                Click below to start using the app
              </p>
            </div>

            <button
              onClick={handleLogin}
              className="w-full btn btn-primary flex items-center justify-center space-x-2 h-12 text-base"
            >
              <Chrome className="h-5 w-5" />
              <span>Start ClassTrack</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )

  const renderProfileSetup = () => (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <div className="mx-auto h-16 w-16 bg-primary rounded-2xl flex items-center justify-center mb-4">
            <User className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Complete Your Profile
          </h1>
        </div>

        <div className="card">
          <div className="card-content">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Full Name
                </label>
                <input type="text" className="input" defaultValue="Test User" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Class Name
                </label>
                <input type="text" className="input" defaultValue="B.Tech CSE" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Section
                </label>
                <input type="text" className="input" defaultValue="A" />
              </div>
              <button
                onClick={handleProfileSetup}
                className="w-full btn btn-primary"
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderHome = () => (
    <div className="min-h-screen bg-background">
      <div className="bg-white dark:bg-gray-900 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="px-4 py-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Welcome back, {profile?.full_name}!
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            {profile?.class_name} - {profile?.section}
          </p>
        </div>
      </div>

      <div className="p-4 space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="card">
            <div className="card-content">
              <div className="flex items-center">
                <Users className="h-8 w-8 text-primary" />
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                    Total Students
                  </p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {mockStudents.length}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-content">
              <div className="flex items-center">
                <BookOpen className="h-8 w-8 text-accent" />
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                    Subjects
                  </p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {mockSubjects.length}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Take Attendance
            </h2>
          </div>
          <div className="card-content space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Select Subject
              </label>
              <select className="input">
                {mockSubjects.map((subject) => (
                  <option key={subject.id} value={subject.name}>
                    {subject.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Lecture Number
              </label>
              <select className="input">
                {Array.from({ length: 8 }, (_, i) => i + 1).map((num) => (
                  <option key={num} value={num}>Lecture {num}</option>
                ))}
              </select>
            </div>
            <button className="w-full btn btn-primary h-12">
              Start Attendance
            </button>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Recent Students
            </h2>
          </div>
          <div className="card-content">
            <div className="space-y-2">
              {mockStudents.slice(0, 3).map((student) => (
                <div key={student.id} className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    {student.name}
                  </span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {student.roll_number}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 dark:bg-gray-900 dark:border-gray-700">
        <div className="flex justify-around">
          <button className="flex flex-col items-center py-2 px-3 text-primary">
            <Home className="h-6 w-6" />
            <span className="text-xs mt-1">Home</span>
          </button>
          <button className="flex flex-col items-center py-2 px-3 text-gray-500 hover:text-gray-700">
            <User className="h-6 w-6" />
            <span className="text-xs mt-1">Profile</span>
          </button>
          <button 
            onClick={() => setCurrentPage('settings')}
            className="flex flex-col items-center py-2 px-3 text-gray-500 hover:text-gray-700"
          >
            <Settings className="h-6 w-6" />
            <span className="text-xs mt-1">Settings</span>
          </button>
        </div>
      </nav>
    </div>
  )

  const renderSettings = () => (
    <div className="min-h-screen bg-background">
      <div className="bg-white dark:bg-gray-900 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setCurrentPage('home')}
              className="btn btn-outline p-2"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <h1 className="text-lg font-semibold text-gray-900 dark:text-white">
              Settings
            </h1>
            <div className="w-10"></div>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Theme Settings */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Appearance
            </h3>
          </div>
          <div className="card-content">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {theme === 'dark' ? (
                  <Moon className="h-5 w-5 text-gray-400" />
                ) : (
                  <Sun className="h-5 w-5 text-gray-400" />
                )}
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    Dark Mode
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Switch between light and dark themes
                  </p>
                </div>
              </div>
              <button
                onClick={toggleTheme}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  theme === 'dark' ? 'bg-primary' : 'bg-gray-200 dark:bg-gray-700'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    theme === 'dark' ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Profile Information */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Profile Information
            </h3>
          </div>
          <div className="card-content space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="font-medium text-gray-900 dark:text-white">
                  Full Name
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {profile?.full_name || 'Not set'}
                </p>
              </div>
            </div>
            
            <div className="flex justify-between items-center">
              <div>
                <p className="font-medium text-gray-900 dark:text-white">
                  Class Name
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {profile?.class_name || 'Not set'}
                </p>
              </div>
            </div>
            
            <div className="flex justify-between items-center">
              <div>
                <p className="font-medium text-gray-900 dark:text-white">
                  Section
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {profile?.section || 'Not set'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* App Information */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              About ClassTrack
            </h3>
          </div>
          <div className="card-content space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Version</span>
              <span className="font-medium text-gray-900 dark:text-white">1.0.0</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Type</span>
              <span className="font-medium text-gray-900 dark:text-white">Progressive Web App</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Current Theme</span>
              <span className="font-medium text-gray-900 dark:text-white capitalize">{theme}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen">
      {currentPage === 'login' && renderLogin()}
      {currentPage === 'profile-setup' && renderProfileSetup()}
      {currentPage === 'home' && renderHome()}
      {currentPage === 'settings' && renderSettings()}
    </div>
  )
}

export default App
