import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Moon, Sun, FileSpreadsheet, BookOpen, Users, AlertCircle, CheckCircle } from 'lucide-react'
import { useApp } from '../contexts/AppContext'
import * as XLSX from 'xlsx'

export default function Settings() {
  const navigate = useNavigate()
  const { theme, toggleTheme, updateStudents, updateSubjects, profile, students, subjects } = useApp()
  const [loading, setLoading] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')
  const fileInputRef = useRef(null)

  const handleExcelUpload = async (event) => {
    const file = event.target.files[0]
    if (!file) return

    // Validate file type
    const validTypes = [
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'text/csv'
    ]
    
    if (!validTypes.includes(file.type)) {
      alert('Please upload a valid Excel (.xlsx, .xls) or CSV file')
      return
    }

    try {
      setLoading(true)
      const data = await file.arrayBuffer()
      const workbook = XLSX.read(data)
      const sheetName = workbook.SheetNames[0]
      const worksheet = workbook.Sheets[sheetName]
      const jsonData = XLSX.utils.sheet_to_json(worksheet)

      if (jsonData.length === 0) {
        alert('The Excel file appears to be empty')
        return
      }

      // Process student data
      const processedStudents = jsonData.map((row, index) => {
        const nameKey = Object.keys(row).find(key => 
          key.toLowerCase().includes('name') || 
          key.toLowerCase().includes('student')
        )
        const rollKey = Object.keys(row).find(key => 
          key.toLowerCase().includes('roll') || 
          key.toLowerCase().includes('id') ||
          key.toLowerCase().includes('number')
        )

        return {
          name: row[nameKey] || `Student ${index + 1}`,
          roll_number: row[rollKey] || `R${String(index + 1).padStart(3, '0')}`,
          id: index + 1
        }
      })

      const { error } = await updateStudents(processedStudents)
      
      if (error) {
        console.error('Error updating students:', error.message)
        alert('Failed to update student data. Please try again.')
      } else {
        setSuccessMessage('Student data updated successfully!')
        setTimeout(() => setSuccessMessage(''), 3000)
      }
    } catch (error) {
      console.error('Error processing file:', error)
      alert('Failed to process the Excel file. Please check the format.')
    } finally {
      setLoading(false)
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    }
  }

  const handleUpdateSubjects = () => {
    navigate('/subject-setup')
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-white dark:bg-gray-900 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="px-4 py-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Settings
          </h1>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Success Message */}
        {successMessage && (
          <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
              <p className="text-sm text-green-700 dark:text-green-400">{successMessage}</p>
            </div>
          </div>
        )}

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

        {/* Class Information */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Class Information
            </h3>
          </div>
          <div className="card-content space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="font-medium text-gray-900 dark:text-white">
                  Class Name
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {profile?.class_name || 'Not set'}
                </p>
              </div>
              <button
                onClick={() => navigate('/edit-profile')}
                className="btn btn-outline text-sm"
              >
                Edit
              </button>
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
              <button
                onClick={() => navigate('/edit-profile')}
                className="btn btn-outline text-sm"
              >
                Edit
              </button>
            </div>
          </div>
        </div>

        {/* Student Data Management */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Student Data
            </h3>
          </div>
          <div className="card-content space-y-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <Users className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    Current Students
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {students.length} students registered
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    Update Student Data
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Upload a new Excel file to replace current data
                  </p>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".xlsx,.xls,.csv"
                  onChange={handleExcelUpload}
                  className="hidden"
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={loading}
                  className="btn btn-outline flex items-center space-x-2"
                >
                  <FileSpreadsheet className="h-4 w-4" />
                  <span>{loading ? 'Uploading...' : 'Upload'}</span>
                </button>
              </div>
              
              <div className="text-xs text-gray-500 dark:text-gray-400">
                <p>• Excel (.xlsx, .xls) or CSV format</p>
                <p>• First column: Student names</p>
                <p>• Second column: Roll numbers</p>
              </div>
            </div>
          </div>
        </div>

        {/* Subject Management */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Subject Management
            </h3>
          </div>
          <div className="card-content space-y-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <BookOpen className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    Current Subjects
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {subjects.length} subjects configured
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
              <button
                onClick={handleUpdateSubjects}
                className="w-full btn btn-outline flex items-center justify-center space-x-2"
              >
                <BookOpen className="h-4 w-4" />
                <span>Update Subjects</span>
              </button>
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
          </div>
        </div>

        {/* Help & Support */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Help & Support
            </h3>
          </div>
          <div className="card-content space-y-3">
            <div className="flex items-center space-x-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
              <AlertCircle className="h-5 w-5 text-yellow-500" />
              <div>
                <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                  Need Help?
                </p>
                <p className="text-xs text-yellow-600 dark:text-yellow-400">
                  Contact your institution's IT support or ClassTrack administrator
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

