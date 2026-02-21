import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Upload, FileSpreadsheet, ArrowRight, ArrowLeft, AlertCircle } from 'lucide-react'
import { useApp } from '../contexts/AppContext'
import * as XLSX from 'xlsx'

export default function ExcelUpload() {
  const navigate = useNavigate()
  const { updateStudents } = useApp()
  const [loading, setLoading] = useState(false)
  const [dragActive, setDragActive] = useState(false)
  const [uploadedFile, setUploadedFile] = useState(null)
  const [students, setStudents] = useState([])
  const [error, setError] = useState('')
  const fileInputRef = useRef(null)

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0])
    }
  }

  const handleFile = async (file) => {
    setError('')
    
    // Validate file type
    const validTypes = [
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'text/csv'
    ]
    
    if (!validTypes.includes(file.type)) {
      setError('Please upload a valid Excel (.xlsx, .xls) or CSV file')
      return
    }

    setUploadedFile(file)

    try {
      const data = await file.arrayBuffer()
      const workbook = XLSX.read(data)
      const sheetName = workbook.SheetNames[0]
      const worksheet = workbook.Sheets[sheetName]
      const jsonData = XLSX.utils.sheet_to_json(worksheet)

      if (jsonData.length === 0) {
        setError('The Excel file appears to be empty')
        return
      }

      // Process student data
      const processedStudents = jsonData.map((row, index) => {
        // Try to find name and roll number columns (case insensitive)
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

      setStudents(processedStudents)
    } catch (error) {
      console.error('Error processing file:', error)
      setError('Failed to process the Excel file. Please check the format.')
    }
  }

  const handleContinue = async () => {
    if (students.length === 0) {
      setError('Please upload a valid Excel file with student data')
      return
    }

    try {
      setLoading(true)
      const { error } = await updateStudents(students)
      
      if (error) {
        console.error('Error saving students:', error.message)
        setError('Failed to save student data. Please try again.')
      } else {
        navigate('/subject-setup')
      }
    } catch (error) {
      console.error('Unexpected error:', error)
      setError('An unexpected error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleBack = () => {
    navigate('/profile-setup')
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="mx-auto h-16 w-16 bg-primary rounded-2xl flex items-center justify-center mb-4">
            <FileSpreadsheet className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Upload Student Data
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Upload an Excel file with student names and roll numbers
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-2">
            <div className="w-3 h-3 bg-accent rounded-full"></div>
            <div className="w-8 h-1 bg-primary rounded"></div>
            <div className="w-3 h-3 bg-primary rounded-full"></div>
            <div className="w-8 h-1 bg-gray-200 dark:bg-gray-700 rounded"></div>
            <div className="w-3 h-3 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
          </div>
          <p className="text-center text-xs text-gray-500 dark:text-gray-400 mt-2">
            Step 2 of 3
          </p>
        </div>

        {/* Upload Area */}
        <div className="mb-6">
          <div
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
              dragActive
                ? 'border-primary bg-primary/5'
                : 'border-gray-300 dark:border-gray-600'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <p className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              Drop your Excel file here
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
              or click to browse
            </p>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="btn btn-outline"
            >
              Choose File
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".xlsx,.xls,.csv"
              onChange={handleFileInput}
              className="hidden"
            />
          </div>
        </div>

        {/* File Format Instructions */}
        <div className="card mb-6">
          <div className="card-content">
            <h3 className="font-medium text-gray-900 dark:text-white mb-2">
              File Format Requirements:
            </h3>
            <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
              <li>• Excel (.xlsx, .xls) or CSV format</li>
              <li>• First column should contain student names</li>
              <li>• Second column should contain roll numbers</li>
              <li>• Column headers are optional</li>
            </ul>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
            <div className="flex items-center">
              <AlertCircle className="h-5 w-5 text-red-500 mr-2" />
              <p className="text-sm text-red-700 dark:text-red-400">{error}</p>
            </div>
          </div>
        )}

        {/* Preview */}
        {students.length > 0 && (
          <div className="card mb-6">
            <div className="card-content">
              <h3 className="font-medium text-gray-900 dark:text-white mb-3">
                Preview ({students.length} students found):
              </h3>
              <div className="max-h-40 overflow-y-auto">
                {students.slice(0, 5).map((student, index) => (
                  <div key={index} className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700 last:border-b-0">
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      {student.name}
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {student.roll_number}
                    </span>
                  </div>
                ))}
                {students.length > 5 && (
                  <p className="text-xs text-gray-500 dark:text-gray-400 text-center mt-2">
                    ... and {students.length - 5} more
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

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
            disabled={loading || students.length === 0}
            className="flex-1 btn btn-primary flex items-center justify-center space-x-2"
          >
            <span>Continue</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            You can update this data later in Settings.
          </p>
        </div>
      </div>
    </div>
  )
}
