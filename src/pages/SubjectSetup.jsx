import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BookOpen, Plus, Minus, ArrowRight, ArrowLeft } from 'lucide-react'
import { useApp } from '../contexts/AppContext'

export default function SubjectSetup() {
  const navigate = useNavigate()
  const { updateSubjects, updateProfile } = useApp()
  const [loading, setLoading] = useState(false)
  const [totalSubjects, setTotalSubjects] = useState(5)
  const [subjects, setSubjects] = useState(
    Array(5).fill().map((_, index) => ({ id: index + 1, name: '' }))
  )

  const handleTotalSubjectsChange = (value) => {
    const newTotal = Math.max(1, Math.min(20, value))
    setTotalSubjects(newTotal)
    
    if (newTotal > subjects.length) {
      // Add new subjects
      const newSubjects = Array(newTotal - subjects.length)
        .fill()
        .map((_, index) => ({ id: subjects.length + index + 1, name: '' }))
      setSubjects([...subjects, ...newSubjects])
    } else if (newTotal < subjects.length) {
      // Remove subjects
      setSubjects(subjects.slice(0, newTotal))
    }
  }

  const handleSubjectNameChange = (index, name) => {
    const newSubjects = [...subjects]
    newSubjects[index].name = name
    setSubjects(newSubjects)
  }

  const handleContinue = async () => {
    // Validate that all subjects have names
    const emptySubjects = subjects.filter(subject => !subject.name.trim())
    if (emptySubjects.length > 0) {
      alert('Please fill in all subject names')
      return
    }

    try {
      setLoading(true)
      const { error } = await updateSubjects(subjects)
      
      if (error) {
        console.error('Error saving subjects:', error.message)
        alert('Failed to save subjects. Please try again.')
      } else {
        // Mark setup as complete
        await updateProfile({ setup_complete: true })
        navigate('/home')
      }
    } catch (error) {
      console.error('Unexpected error:', error)
      alert('An unexpected error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleBack = () => {
    navigate('/excel-upload')
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="mx-auto h-16 w-16 bg-primary rounded-2xl flex items-center justify-center mb-4">
            <BookOpen className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Setup Subjects
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Add the subjects you'll be taking attendance for
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-2">
            <div className="w-3 h-3 bg-accent rounded-full"></div>
            <div className="w-8 h-1 bg-accent rounded"></div>
            <div className="w-3 h-3 bg-accent rounded-full"></div>
            <div className="w-8 h-1 bg-primary rounded"></div>
            <div className="w-3 h-3 bg-primary rounded-full"></div>
          </div>
          <p className="text-center text-xs text-gray-500 dark:text-gray-400 mt-2">
            Step 3 of 3
          </p>
        </div>

        {/* Total Subjects */}
        <div className="card mb-6">
          <div className="card-content">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              Total Number of Subjects
            </label>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => handleTotalSubjectsChange(totalSubjects - 1)}
                className="btn btn-outline w-10 h-10 p-0"
                disabled={totalSubjects <= 1}
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="text-2xl font-bold text-primary min-w-[3rem] text-center">
                {totalSubjects}
              </span>
              <button
                onClick={() => handleTotalSubjectsChange(totalSubjects + 1)}
                className="btn btn-outline w-10 h-10 p-0"
                disabled={totalSubjects >= 20}
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
              You can change this later in Settings
            </p>
          </div>
        </div>

        {/* Subject Names */}
        <div className="space-y-4 mb-8">
          <h3 className="font-medium text-gray-900 dark:text-white">
            Subject Names
          </h3>
          {subjects.map((subject, index) => (
            <div key={subject.id} className="flex items-center space-x-3">
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400 w-8">
                {index + 1}.
              </span>
              <input
                type="text"
                value={subject.name}
                onChange={(e) => handleSubjectNameChange(index, e.target.value)}
                className="input flex-1"
                placeholder={`Subject ${index + 1} name`}
              />
            </div>
          ))}
        </div>

        {/* Sample Subject Names */}
        <div className="card mb-6">
          <div className="card-content">
            <h3 className="font-medium text-gray-900 dark:text-white mb-2">
              Sample Subject Names:
            </h3>
            <div className="grid grid-cols-2 gap-2 text-sm">
              {[
                'Mathematics', 'Physics', 'Chemistry', 'Biology',
                'Computer Science', 'English', 'History', 'Geography'
              ].map((sample, index) => (
                <button
                  key={index}
                  onClick={() => {
                    const newSubjects = [...subjects]
                    newSubjects[index].name = sample
                    setSubjects(newSubjects)
                  }}
                  className="text-left p-2 rounded border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400"
                >
                  {sample}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-3">
          <button
            onClick={handleBack}
            className="flex-1 btn btn-outline flex items-center justify-center space-x-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back</span>
          </button>
          <button
            onClick={handleContinue}
            disabled={loading}
            className="flex-1 btn btn-primary flex items-center justify-center space-x-2"
          >
            <span>Complete Setup</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            You're almost done! After this step, you'll be ready to start taking attendance.
          </p>
        </div>
      </div>
    </div>
  )
}
