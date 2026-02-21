import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from './AuthContext'

const AppContext = createContext({})

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  const { user } = useAuth()
  const [profile, setProfile] = useState(null)
  const [students, setStudents] = useState([])
  const [subjects, setSubjects] = useState([])
  const [attendanceRecords, setAttendanceRecords] = useState([])
  const [theme, setTheme] = useState('light')

  // Load user profile
  useEffect(() => {
    if (user) {
      loadProfile()
      loadStudents()
      loadSubjects()
      loadAttendanceRecords()
      loadTheme()
    }
  }, [user])

  const loadProfile = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single()
      
      if (data) {
        setProfile(data)
      }
    } catch (error) {
      console.log('Supabase not configured. Using mock data for development.')
      // Mock profile for development
      setProfile({
        id: user.id,
        email: user.email,
        full_name: 'Test User',
        class_name: 'B.Tech CSE',
        section: 'A',
        setup_complete: false
      })
    }
  }

  const updateProfile = async (updates) => {
    const { data, error } = await supabase
      .from('profiles')
      .upsert({
        id: user.id,
        email: user.email,
        avatar_url: user.user_metadata?.avatar_url,
        ...updates,
        updated_at: new Date().toISOString()
      })
      .select()
      .single()

    if (data) {
      setProfile(data)
      // Update user metadata if setup is complete
      if (updates.setup_complete) {
        await supabase.auth.updateUser({
          data: { setup_complete: true }
        })
      }
    }
    return { data, error }
  }

  const loadStudents = async () => {
    try {
      const { data, error } = await supabase
        .from('students')
        .select('*')
        .eq('profile_id', user.id)
        .order('roll_number')

      if (data) {
        setStudents(data)
      }
    } catch (error) {
      console.log('Supabase not configured. Using mock student data for development.')
      // Mock students for development
      setStudents([
        { id: 1, name: 'John Doe', roll_number: 'R001' },
        { id: 2, name: 'Jane Smith', roll_number: 'R002' },
        { id: 3, name: 'Mike Johnson', roll_number: 'R003' },
        { id: 4, name: 'Sarah Wilson', roll_number: 'R004' },
        { id: 5, name: 'David Brown', roll_number: 'R005' }
      ])
    }
  }

  const updateStudents = async (studentsData) => {
    // Delete existing students
    await supabase
      .from('students')
      .delete()
      .eq('profile_id', user.id)

    // Insert new students
    const studentsWithProfile = studentsData.map(student => ({
      ...student,
      profile_id: user.id
    }))

    const { data, error } = await supabase
      .from('students')
      .insert(studentsWithProfile)
      .select()

    if (data) {
      setStudents(data)
    }
    return { data, error }
  }

  const loadSubjects = async () => {
    try {
      const { data, error } = await supabase
        .from('subjects')
        .select('*')
        .eq('profile_id', user.id)
        .order('name')

      if (data) {
        setSubjects(data)
      }
    } catch (error) {
      console.log('Supabase not configured. Using mock subject data for development.')
      // Mock subjects for development
      setSubjects([
        { id: 1, name: 'Mathematics' },
        { id: 2, name: 'Physics' },
        { id: 3, name: 'Chemistry' },
        { id: 4, name: 'Computer Science' },
        { id: 5, name: 'English' }
      ])
    }
  }

  const updateSubjects = async (subjectsData) => {
    // Delete existing subjects
    await supabase
      .from('subjects')
      .delete()
      .eq('profile_id', user.id)

    // Insert new subjects
    const subjectsWithProfile = subjectsData.map(subject => ({
      ...subject,
      profile_id: user.id
    }))

    const { data, error } = await supabase
      .from('subjects')
      .insert(subjectsWithProfile)
      .select()

    if (data) {
      setSubjects(data)
    }
    return { data, error }
  }

  const loadAttendanceRecords = async () => {
    const { data, error } = await supabase
      .from('attendance_records')
      .select('*')
      .eq('profile_id', user.id)
      .order('created_at', { ascending: false })

    if (data) {
      setAttendanceRecords(data)
    }
  }

  const saveAttendanceRecord = async (record) => {
    const { data, error } = await supabase
      .from('attendance_records')
      .insert({
        ...record,
        profile_id: user.id,
        created_at: new Date().toISOString()
      })
      .select()
      .single()

    if (data) {
      setAttendanceRecords(prev => [data, ...prev])
    }
    return { data, error }
  }

  const loadTheme = () => {
    const savedTheme = localStorage.getItem('theme') || 'light'
    setTheme(savedTheme)
    document.documentElement.classList.toggle('dark', savedTheme === 'dark')
  }

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
    document.documentElement.classList.toggle('dark', newTheme === 'dark')
  }

  const value = {
    profile,
    students,
    subjects,
    attendanceRecords,
    theme,
    updateProfile,
    updateStudents,
    updateSubjects,
    saveAttendanceRecord,
    toggleTheme,
    loadProfile,
    loadStudents,
    loadSubjects,
    loadAttendanceRecords
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}
