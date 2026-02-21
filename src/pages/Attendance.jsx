import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Search, CheckSquare, Square, Download, Users } from 'lucide-react'
import { useApp } from '../contexts/AppContext'

export default function Attendance() {
  const { subject, lecture } = useParams()
  const navigate = useNavigate()
  const { students, saveAttendanceRecord } = useApp()
  const [attendance, setAttendance] = useState({})
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(false)

  const subjectName = decodeURIComponent(subject)
  const lectureNumber = parseInt(lecture)

  useEffect(() => {
    // Initialize attendance with all students marked as absent
    const initialAttendance = {}
    students.forEach(student => {
      initialAttendance[student.id] = false
    })
    setAttendance(initialAttendance)
  }, [students])

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.roll_number.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const presentCount = Object.values(attendance).filter(Boolean).length
  const totalCount = students.length

  const handleToggleAttendance = (studentId) => {
    setAttendance(prev => ({
      ...prev,
      [studentId]: !prev[studentId]
    }))
  }

  const handleSelectAll = () => {
    const allPresent = filteredStudents.reduce((acc, student) => {
      acc[student.id] = true
      return acc
    }, {})
    setAttendance(prev => ({ ...prev, ...allPresent }))
  }

  const handleSelectNone = () => {
    const allAbsent = filteredStudents.reduce((acc, student) => {
      acc[student.id] = false
      return acc
    }, {})
    setAttendance(prev => ({ ...prev, ...allAbsent }))
  }

  const handleCompleteAttendance = async () => {
    if (presentCount === 0) {
      const confirmed = window.confirm('No students are marked as present. Are you sure you want to continue?')
      if (!confirmed) return
    }

    try {
      setLoading(true)
      
      const presentStudents = students.filter(student => attendance[student.id])
      const absentStudents = students.filter(student => !attendance[student.id])

      const attendanceRecord = {
        subject_name: subjectName,
        lecture_number: lectureNumber,
        present_count: presentCount,
        total_count: totalCount,
        present_students: presentStudents,
        absent_students: absentStudents,
        attendance_data: attendance
      }

      const { error } = await saveAttendanceRecord(attendanceRecord)
      
      if (error) {
        console.error('Error saving attendance:', error.message)
        alert('Failed to save attendance. Please try again.')
      } else {
        navigate('/attendance-complete', {
          state: { 
            attendanceRecord,
            subjectName,
            lectureNumber,
            presentCount,
            totalCount
          }
        })
      }
    } catch (error) {
      console.error('Unexpected error:', error)
      alert('An unexpected error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (students.length === 0) {
    return (
      <div className="min-h-screen bg-background p-4">
        <div className="max-w-md mx-auto">
          <div className="text-center py-12">
            <Users className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              No Students Found
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Please upload student data first in Settings.
            </p>
            <button
              onClick={() => navigate('/settings')}
              className="btn btn-primary"
            >
              Go to Settings
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-white dark:bg-gray-900 shadow-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-10">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between mb-3">
            <button
              onClick={() => navigate('/home')}
              className="btn btn-outline p-2"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div className="text-center flex-1">
              <h1 className="text-lg font-semibold text-gray-900 dark:text-white">
                {subjectName}
              </h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Lecture {lectureNumber}
              </p>
            </div>
            <div className="w-10"></div>
          </div>

          {/* Stats */}
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">
              Present: <span className="font-semibold text-accent">{presentCount}</span>
            </span>
            <span className="text-gray-600 dark:text-gray-400">
              Total: <span className="font-semibold">{totalCount}</span>
            </span>
          </div>
        </div>
      </div>

      <div className="p-4">
        {/* Search */}
        <div className="mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search students..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-10"
            />
          </div>
        </div>

        {/* Bulk Actions */}
        <div className="flex space-x-2 mb-4">
          <button
            onClick={handleSelectAll}
            className="flex-1 btn btn-outline text-sm"
          >
            Select All
          </button>
          <button
            onClick={handleSelectNone}
            className="flex-1 btn btn-outline text-sm"
          >
            Select None
          </button>
        </div>

        {/* Student List */}
        <div className="space-y-2 mb-6">
          {filteredStudents.map((student) => (
            <div
              key={student.id}
              className="card p-4"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="font-medium text-gray-900 dark:text-white">
                    {student.name}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Roll: {student.roll_number}
                  </p>
                </div>
                <button
                  onClick={() => handleToggleAttendance(student.id)}
                  className={`p-2 rounded-lg transition-colors ${
                    attendance[student.id]
                      ? 'bg-accent text-white'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  {attendance[student.id] ? (
                    <CheckSquare className="h-5 w-5" />
                  ) : (
                    <Square className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Complete Button */}
        <button
          onClick={handleCompleteAttendance}
          disabled={loading}
          className="w-full btn btn-primary flex items-center justify-center space-x-2 h-12"
        >
          <Download className="h-5 w-5" />
          <span>Complete Attendance ({presentCount}/{totalCount})</span>
        </button>

        {loading && (
          <div className="text-center mt-4">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary mx-auto"></div>
            <p className="text-sm text-gray-500 mt-2">Saving attendance...</p>
          </div>
        )}
      </div>
    </div>
  )
}
