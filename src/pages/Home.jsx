import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { BookOpen, Users, Calendar, FileText, Plus } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useApp } from '../contexts/AppContext'

export default function Home() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { profile, students, subjects, attendanceRecords } = useApp()
  const [selectedSubject, setSelectedSubject] = useState('')
  const [selectedLecture, setSelectedLecture] = useState(1)

  useEffect(() => {
    if (subjects.length > 0 && !selectedSubject) {
      setSelectedSubject(subjects[0].name)
    }
  }, [subjects, selectedSubject])

  const handleStartAttendance = () => {
    if (!selectedSubject) {
      alert('Please select a subject')
      return
    }
    navigate(`/attendance/${encodeURIComponent(selectedSubject)}/${selectedLecture}`)
  }

  const getRecentAttendance = () => {
    return attendanceRecords.slice(0, 3)
  }

  const getAttendanceStats = () => {
    const totalRecords = attendanceRecords.length
    const thisWeek = attendanceRecords.filter(record => {
      const recordDate = new Date(record.created_at)
      const weekAgo = new Date()
      weekAgo.setDate(weekAgo.getDate() - 7)
      return recordDate >= weekAgo
    }).length

    return { totalRecords, thisWeek }
  }

  const stats = getAttendanceStats()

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
            Welcome back, {profile.full_name?.split(' ')[0] || 'User'}!
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            {profile.class_name} - {profile.section}
          </p>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Quick Stats */}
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
                    {students.length}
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
                    {subjects.length}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Attendance Taking Section */}
        <div className="card">
          <div className="card-header">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Take Attendance
            </h2>
          </div>
          <div className="card-content space-y-4">
            {/* Subject Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Select Subject
              </label>
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="input"
              >
                {subjects.map((subject) => (
                  <option key={subject.id} value={subject.name}>
                    {subject.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Lecture Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Lecture Number
              </label>
              <select
                value={selectedLecture}
                onChange={(e) => setSelectedLecture(parseInt(e.target.value))}
                className="input"
              >
                {Array.from({ length: 8 }, (_, i) => i + 1).map((num) => (
                  <option key={num} value={num}>
                    Lecture {num}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={handleStartAttendance}
              className="w-full btn btn-primary flex items-center justify-center space-x-2 h-12"
            >
              <Plus className="h-5 w-5" />
              <span>Start Attendance</span>
            </button>
          </div>
        </div>

        {/* Recent Attendance */}
        {attendanceRecords.length > 0 && (
          <div className="card">
            <div className="card-header">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Recent Attendance
              </h2>
            </div>
            <div className="card-content">
              <div className="space-y-3">
                {getRecentAttendance().map((record, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Calendar className="h-5 w-5 text-gray-400" />
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {record.subject_name}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Lecture {record.lecture_number}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {record.present_count}/{record.total_count}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {new Date(record.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="card">
          <div className="card-header">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Quick Actions
            </h2>
          </div>
          <div className="card-content">
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => navigate('/profile')}
                className="p-4 text-center border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800"
              >
                <Users className="h-6 w-6 text-primary mx-auto mb-2" />
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  View Students
                </p>
              </button>
              <button
                onClick={() => navigate('/settings')}
                className="p-4 text-center border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800"
              >
                <FileText className="h-6 w-6 text-accent mx-auto mb-2" />
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  Settings
                </p>
              </button>
            </div>
          </div>
        </div>

        {/* Attendance Stats */}
        <div className="card">
          <div className="card-header">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Attendance Statistics
            </h2>
          </div>
          <div className="card-content">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">
                  {stats.totalRecords}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Total Records
                </p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-accent">
                  {stats.thisWeek}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  This Week
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
