import { useState } from 'react'
function App() {
  const [currentView, setCurrentView] = useState('landing')
  const [adminId, setAdminId] = useState('')
  const [adminPassword, setAdminPassword] = useState('')
  const [principalId, setPrincipalId] = useState('')
  const [principalPassword, setPrincipalPassword] = useState('')
  const [schoolAdminId, setSchoolAdminId] = useState('')
  const [schoolAdminPassword, setSchoolAdminPassword] = useState('')
  const [teacherId, setTeacherId] = useState('')
  const [teacherPassword, setTeacherPassword] = useState('')
  const [selectedSchool, setSelectedSchool] = useState('')
  const [selectedRole, setSelectedRole] = useState('')
  const [activeTab, setActiveTab] = useState('attendance-tab')
  const [isClassTeacher, setIsClassTeacher] = useState(false)
  const [showClassTeacherField, setShowClassTeacherField] = useState(false)
  const [loginError, setLoginError] = useState(false)
  const [selectedPeriod, setSelectedPeriod] = useState(1)
  const [loading, setLoading] = useState(false)
  
  // Form selections
  const [selectedClass, setSelectedClass] = useState('class1')
  const [selectedMonth, setSelectedMonth] = useState('january')
  
  // Get current day for teacher assignments
  const getCurrentDay = () => {
    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday']
    const today = new Date()
    return days[today.getDay()]
  }
  
  // Students data
  const [students, setStudents] = useState([
    { id: 1, name: 'Amit Sharma', rollNo: '101', class: 'class1', photo: 'https://via.placeholder.com/50' },
    { id: 2, name: 'Priya Singh', rollNo: '102', class: 'class1', photo: 'https://via.placeholder.com/50' },
    { id: 3, name: 'Rahul Kumar', rollNo: '103', class: 'class1', photo: 'https://via.placeholder.com/50' },
    { id: 4, name: 'Anita Verma', rollNo: '104', class: 'class2', photo: 'https://via.placeholder.com/50' },
    { id: 5, name: 'Vikram Patel', rollNo: '105', class: 'class2', photo: 'https://via.placeholder.com/50' },
    { id: 6, name: 'Sunita Reddy', rollNo: '106', class: 'class2', photo: 'https://via.placeholder.com/50' },
    { id: 7, name: 'Rajesh Gupta', rollNo: '107', class: 'class3', photo: 'https://via.placeholder.com/50' },
    { id: 8, name: 'Meena Desai', rollNo: '108', class: 'class3', photo: 'https://via.placeholder.com/50' },
  ])
  
  // Attendance data
  const [attendanceData, setAttendanceData] = useState([
    { id: 1, date: '2023-01-01', studentId: 1, studentName: 'Amit Sharma', rollNo: '101', class: 'class1', period: 1, status: 'Present', reason: '' },
    { id: 2, date: '2023-01-01', studentId: 2, studentName: 'Priya Singh', rollNo: '102', class: 'class1', period: 1, status: 'Absent', reason: 'Sick leave' },
    { id: 3, date: '2023-01-01', studentId: 3, studentName: 'Rahul Kumar', rollNo: '103', class: 'class1', period: 1, status: 'Present', reason: '' },
    { id: 4, date: '2023-01-01', studentId: 4, studentName: 'Anita Verma', rollNo: '104', class: 'class2', period: 2, status: 'Present', reason: '' },
    { id: 5, date: '2023-01-01', studentId: 5, studentName: 'Vikram Patel', rollNo: '105', class: 'class2', period: 2, status: 'Present', reason: '' },
    { id: 6, date: '2023-01-01', studentId: 6, studentName: 'Sunita Reddy', rollNo: '106', class: 'class2', period: 2, status: 'Absent', reason: 'Family emergency' },
    { id: 7, date: '2023-01-02', studentId: 1, studentName: 'Amit Sharma', rollNo: '101', class: 'class1', period: 1, status: 'Absent', reason: 'Family function' },
    { id: 8, date: '2023-01-02', studentId: 2, studentName: 'Priya Singh', rollNo: '102', class: 'class1', period: 1, status: 'Present', reason: '' },
  ])
  
  // Teacher assignments - now with assignments for all days
  const [teacherAssignments, setTeacherAssignments] = useState([
    // Monday assignments
    { teacherId: 'teacher', teacherName: 'Rajesh Kumar', subject: 'Mathematics', class: 'class1', period: 1, day: 'monday' },
    { teacherId: 'teacher', teacherName: 'Rajesh Kumar', subject: 'Mathematics', class: 'class2', period: 3, day: 'monday' },
    { teacherId: 'teacher', teacherName: 'Rajesh Kumar', subject: 'Mathematics', class: 'class3', period: 5, day: 'monday' },
    
    // Tuesday assignments
    { teacherId: 'teacher', teacherName: 'Rajesh Kumar', subject: 'Mathematics', class: 'class1', period: 2, day: 'tuesday' },
    { teacherId: 'teacher', teacherName: 'Rajesh Kumar', subject: 'Mathematics', class: 'class2', period: 4, day: 'tuesday' },
    { teacherId: 'teacher', teacherName: 'Rajesh Kumar', subject: 'Mathematics', class: 'class3', period: 6, day: 'tuesday' },
    
    // Wednesday assignments
    { teacherId: 'teacher', teacherName: 'Rajesh Kumar', subject: 'Mathematics', class: 'class1', period: 3, day: 'wednesday' },
    { teacherId: 'teacher', teacherName: 'Rajesh Kumar', subject: 'Mathematics', class: 'class2', period: 5, day: 'wednesday' },
    { teacherId: 'teacher', teacherName: 'Rajesh Kumar', subject: 'Mathematics', class: 'class3', period: 7, day: 'wednesday' },
    
    // Thursday assignments
    { teacherId: 'teacher', teacherName: 'Rajesh Kumar', subject: 'Mathematics', class: 'class1', period: 4, day: 'thursday' },
    { teacherId: 'teacher', teacherName: 'Rajesh Kumar', subject: 'Mathematics', class: 'class2', period: 6, day: 'thursday' },
    { teacherId: 'teacher', teacherName: 'Rajesh Kumar', subject: 'Mathematics', class: 'class3', period: 1, day: 'thursday' },
    
    // Friday assignments
    { teacherId: 'teacher', teacherName: 'Rajesh Kumar', subject: 'Mathematics', class: 'class1', period: 5, day: 'friday' },
    { teacherId: 'teacher', teacherName: 'Rajesh Kumar', subject: 'Mathematics', class: 'class2', period: 7, day: 'friday' },
    { teacherId: 'teacher', teacherName: 'Rajesh Kumar', subject: 'Mathematics', class: 'class3', period: 2, day: 'friday' },
    
    // Saturday assignments (if applicable)
    { teacherId: 'teacher', teacherName: 'Rajesh Kumar', subject: 'Mathematics', class: 'class1', period: 6, day: 'saturday' },
    { teacherId: 'teacher', teacherName: 'Rajesh Kumar', subject: 'Mathematics', class: 'class2', period: 1, day: 'saturday' },
    { teacherId: 'teacher', teacherName: 'Rajesh Kumar', subject: 'Mathematics', class: 'class3', period: 3, day: 'saturday' },
    
    // Sunday assignments (if applicable)
    { teacherId: 'teacher', teacherName: 'Rajesh Kumar', subject: 'Mathematics', class: 'class1', period: 7, day: 'sunday' },
    { teacherId: 'teacher', teacherName: 'Rajesh Kumar', subject: 'Mathematics', class: 'class2', period: 2, day: 'sunday' },
    { teacherId: 'teacher', teacherName: 'Rajesh Kumar', subject: 'Mathematics', class: 'class3', period: 4, day: 'sunday' },
  ])
  
  // Current teacher assignments (for logged-in teacher)
  const [currentTeacherAssignments, setCurrentTeacherAssignments] = useState([])
  
  // Edit state
  const [editingAttendance, setEditingAttendance] = useState(null)
  const [editForm, setEditForm] = useState({ status: '', reason: '' })
  
  // Teachers state for management (with credentials)
  const [teachers, setTeachers] = useState([
    { id: 'teacher', name: 'Rajesh Kumar', subject: 'Mathematics', classTeacher: 'Class 1', password: 'teacher123' }
  ])
  
  // Teacher editing states
  const [editingTeacherId, setEditingTeacherId] = useState(null)
  const [editTeacherForm, setEditTeacherForm] = useState({ subject: '', classTeacher: '' })
  
  // Principals and School Admins with credentials
  const [principals, setPrincipals] = useState([
    { id: 'principal', name: 'Dr. S. Sharma', schoolId: 'SCH001', password: 'principal123' }
  ])
  
  const [schoolAdmins, setSchoolAdmins] = useState([
    { id: 'schooladmin', name: 'Rajiv Verma', schoolId: 'SCH001', password: 'admin123' }
  ])
  
  const showSection = (section) => {
    setCurrentView(section)
    setLoginError(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  
  const handleLogin = (e, userType) => {
    e.preventDefault()
    setLoading(true)
    
    setTimeout(() => {
      let isAuthenticated = false
      
      switch(userType) {
        case 'admin':
          isAuthenticated = adminId === 'admin' && adminPassword === 'admin123'
          break
        case 'principal':
          isAuthenticated = principals.some(p => p.id === principalId && p.password === principalPassword)
          break
        case 'schoolAdmin':
          isAuthenticated = schoolAdmins.some(sa => sa.id === schoolAdminId && sa.password === schoolAdminPassword)
          break
        case 'teacher':
          isAuthenticated = teachers.some(t => t.id === teacherId && t.password === teacherPassword)
          if (isAuthenticated) {
            // Set current teacher assignments
            const assignments = teacherAssignments.filter(ta => ta.teacherId === teacherId)
            setCurrentTeacherAssignments(assignments)
          }
          break
        default:
          isAuthenticated = false
      }
      
      if (isAuthenticated) {
        setLoginError(false)
        switch(userType) {
          case 'admin':
            setCurrentView('admin-dashboard')
            break
          case 'principal':
            setCurrentView('principal-dashboard')
            break
          case 'schoolAdmin':
            setCurrentView('school-admin-dashboard')
            break
          case 'teacher':
            setCurrentView('teacher-dashboard')
            break
        }
      } else {
        setLoginError(true)
      }
      setLoading(false)
    }, 800)
  }
  
  const logout = () => {
    setCurrentView('landing')
    // Reset all form states
    setAdminId('')
    setAdminPassword('')
    setPrincipalId('')
    setPrincipalPassword('')
    setSchoolAdminId('')
    setSchoolAdminPassword('')
    setTeacherId('')
    setTeacherPassword('')
    setSelectedSchool('')
    setSelectedRole('')
    setActiveTab('attendance-tab')
    setIsClassTeacher(false)
    setShowClassTeacherField(false)
    setLoginError(false)
    setSelectedPeriod(1)
    setSelectedClass('class1')
    setSelectedMonth('january')
    setEditingAttendance(null)
    setCurrentTeacherAssignments([])
  }
  
  const showRoleSelection = () => {
    if (selectedSchool) {
      setSelectedRole('role-selection')
    } else {
      setSelectedRole('')
    }
  }
  
  const openTab = (evt, tabName) => {
    setActiveTab(tabName)
  }
  
  const selectPeriod = (element, period) => {
    setSelectedPeriod(period)
    document.querySelectorAll('.period-btn').forEach(btn => {
      btn.classList.remove('active')
    })
    element.classList.add('active')
  }
  
  const handleFormSubmit = (e, action) => {
    e.preventDefault()
    setLoading(true)
    
    setTimeout(() => {
      switch(action) {
        case 'createPrincipal':
          const principalName = document.getElementById('principal-name').value
          const principalSchool = document.getElementById('principal-school').value
          
          // Generate a unique ID based on name and school
          const principalId = principalName.toLowerCase().replace(/\s+/g, '_') + '_' + principalSchool.toLowerCase()
          
          // Generate a default password
          const principalPassword = 'principal' + Math.floor(1000 + Math.random() * 9000)
          
          // Create new principal
          const newPrincipal = {
            id: principalId,
            name: principalName,
            schoolId: principalSchool,
            password: principalPassword
          }
          
          // Add to principals list
          setPrincipals(prev => [...prev, newPrincipal])
          
          alert(`Principal account created for ${principalName} at school ${principalSchool}\n\nLogin ID: ${principalId}\nPassword: ${principalPassword}`)
          setCurrentView('admin-dashboard')
          break
        case 'createSchoolAdmin':
          const adminName = document.getElementById('admin-name').value
          const adminSchool = document.getElementById('admin-school').value
          
          // Generate a unique ID based on name and school
          const adminId = adminName.toLowerCase().replace(/\s+/g, '_') + '_' + adminSchool.toLowerCase()
          
          // Generate a default password
          const adminPassword = 'admin' + Math.floor(1000 + Math.random() * 9000)
          
          // Create new school admin
          const newAdmin = {
            id: adminId,
            name: adminName,
            schoolId: adminSchool,
            password: adminPassword
          }
          
          // Add to school admins list
          setSchoolAdmins(prev => [...prev, newAdmin])
          
          alert(`School admin account created for ${adminName} at school ${adminSchool}\n\nLogin ID: ${adminId}\nPassword: ${adminPassword}`)
          setCurrentView('admin-dashboard')
          break
        case 'addSchool':
          const regId = document.getElementById('school-reg-id').value
          const schoolName = document.getElementById('school-name').value
          const address = document.getElementById('school-address').value
          alert(`School added: ${schoolName} (${regId})`)
          setCurrentView('admin-dashboard')
          break
        case 'deleteSchool':
          const schoolId = document.getElementById('delete-school-id').value
          if (confirm(`Are you sure you want to delete school ${schoolId}?`)) {
            alert(`School ${schoolId} deleted`)
            setCurrentView('admin-dashboard')
          }
          break
        case 'createTeacher':
          const teacherName = document.getElementById('teacher-name').value
          const subject = document.getElementById('teacher-subject').value
          const classTeacherValue = isClassTeacher ? document.getElementById('class-teacher-class').value : '-'
          
          // Generate a unique ID based on name and subject
          const teacherId = teacherName.toLowerCase().replace(/\s+/g, '_') + '_' + subject.toLowerCase()
          
          // Generate a default password
          const teacherPassword = 'teacher' + Math.floor(1000 + Math.random() * 9000)
          
          // Create new teacher
          const newTeacher = {
            id: teacherId,
            name: teacherName,
            subject: subject,
            classTeacher: classTeacherValue,
            password: teacherPassword
          }
          
          // Add to teachers list
          setTeachers(prev => [...prev, newTeacher])
          
          alert(`Teacher account created for ${teacherName} teaching ${subject}${isClassTeacher ? ' (Class Teacher)' : ''}\n\nLogin ID: ${teacherId}\nPassword: ${teacherPassword}`)
          setCurrentView('school-admin-dashboard')
          break
        case 'registerStudent':
          const studentName = document.getElementById('student-name').value
          const roll = document.getElementById('student-roll').value
          const studentClass = document.getElementById('student-class').value
          
          // Create new student
          const newStudent = {
            id: students.length + 1,
            name: studentName,
            rollNo: roll,
            class: studentClass,
            photo: `https://via.placeholder.com/50?text=${studentName.charAt(0)}`
          }
          
          // Add to students list
          setStudents(prev => [...prev, newStudent])
          
          // Create attendance records for the new student for the current month
          const daysInMonth = 31
          const newAttendanceRecords = []
          for (let day = 1; day <= daysInMonth; day++) {
            for (let period = 1; period <= 7; period++) {
              newAttendanceRecords.push({
                id: attendanceData.length + newAttendanceRecords.length + 1,
                date: `2023-01-${day.toString().padStart(2, '0')}`,
                studentId: newStudent.id,
                studentName: newStudent.name,
                rollNo: newStudent.rollNo,
                class: studentClass,
                period: period,
                status: 'Present',
                reason: ''
              })
            }
          }
          
          // Add to attendance data
          setAttendanceData(prev => [...prev, ...newAttendanceRecords])
          
          alert(`Student ${studentName} (Roll: ${roll}) registered in ${studentClass}`)
          e.target.reset()
          break
      }
      setLoading(false)
    }, 1000)
  }
  
  const handleAction = (action) => {
    setLoading(true)
    
    setTimeout(() => {
      switch(action) {
        case 'loadAttendance':
          // This is now handled by the filtered data
          break
        case 'downloadMiddayData':
          alert('Midday meal data sent to Government of Punjab')
          break
        case 'takeAttendancePhoto':
          alert('Attendance photo taken. Students are being recognized...')
          break
        case 'retakePhoto':
          alert('Retaking photo...')
          break
        case 'markAttendanceManually':
          alert('Manual attendance marking mode activated')
          break
        case 'submitAttendance':
          alert('Attendance submitted successfully')
          break
      }
      setLoading(false)
    }, 500)
  }
  
  // Handle edit button click
  const handleEditClick = (attendance) => {
    setEditingAttendance(attendance.id)
    setEditForm({
      status: attendance.status,
      reason: attendance.reason || ''
    })
  }
  
  // Handle save edit
  const handleSaveEdit = () => {
    setAttendanceData(prevData => 
      prevData.map(item => 
        item.id === editingAttendance 
          ? { ...item, status: editForm.status, reason: editForm.reason }
          : item
      )
    )
    setEditingAttendance(null)
    setEditForm({ status: '', reason: '' })
  }
  
  // Handle cancel edit
  const handleCancelEdit = () => {
    setEditingAttendance(null)
    setEditForm({ status: '', reason: '' })
  }
  
  // Handle remove button click
  const handleRemoveClick = (id) => {
    if (confirm('Are you sure you want to remove this student from the attendance sheet? This action cannot be undone.')) {
      setAttendanceData(prevData => prevData.filter(item => item.id !== id))
    }
  }
  
  // Handle edit form change
  const handleEditFormChange = (e) => {
    const { name, value } = e.target
    setEditForm(prev => ({
      ...prev,
      [name]: value
    }))
  }
  
  // Teacher management functions
  const handleEditTeacher = (teacher) => {
    setEditingTeacherId(teacher.id)
    setEditTeacherForm({
      subject: teacher.subject,
      classTeacher: teacher.classTeacher
    })
  }
  
  const handleSaveTeacherEdit = () => {
    setTeachers(prev => 
      prev.map(teacher => 
        teacher.id === editingTeacherId 
          ? { ...teacher, subject: editTeacherForm.subject, classTeacher: editTeacherForm.classTeacher }
          : teacher
      )
    )
    setEditingTeacherId(null)
    alert('Teacher information updated successfully')
  }
  
  const handleCancelTeacherEdit = () => {
    setEditingTeacherId(null)
  }
  
  const handleDeleteTeacher = (teacherId) => {
    if (confirm('Are you sure you want to delete this teacher? This action cannot be undone.')) {
      setTeachers(prev => prev.filter(teacher => teacher.id !== teacherId))
      alert('Teacher deleted successfully')
    }
  }
  
  const handleTeacherEditFormChange = (e) => {
    const { name, value } = e.target
    setEditTeacherForm(prev => ({
      ...prev,
      [name]: value
    }))
  }
  
  // Filter attendance data based on selected class and month
  const filteredAttendanceData = attendanceData.filter(item => {
    // For principal dashboard - filter by class and month
    if (currentView === 'principal-dashboard') {
      const monthMap = {
        'january': '01',
        'february': '02',
        'march': '03'
      }
      const monthNumber = monthMap[selectedMonth] || '01'
      return item.class === selectedClass && item.date.includes(`-${monthNumber}-`)
    }
    
    // For teacher dashboard - filter by teacher assignments and selected period
    if (currentView === 'teacher-dashboard') {
      const today = new Date()
      const dayOfWeek = today.toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase()
      
      return currentTeacherAssignments.some(assignment => 
        assignment.class === item.class && 
        assignment.period === selectedPeriod &&
        assignment.day === dayOfWeek
      )
    }
    
    return true
  })
  
  // Get unique dates for the filtered data
  const getUniqueDates = () => {
    const dates = [...new Set(filteredAttendanceData.map(item => item.date))]
    return dates.sort()
  }
  
  // Get students for the selected class
  const getStudentsForClass = () => {
    return students.filter(student => student.class === selectedClass)
  }
  
  // Get teacher's assigned classes and periods for today
  const getTeacherAssignmentsForToday = () => {
    const today = new Date()
    const dayOfWeek = today.toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase()
    
    return currentTeacherAssignments
      .filter(assignment => assignment.day === dayOfWeek)
      .sort((a, b) => a.period - b.period)
  }
  
  // Get school name by ID
  const getSchoolName = (schoolId) => {
    const schools = {
      'SCH001': 'Government High School',
      'SCH002': 'Girls High School'
    }
    return schools[schoolId] || schoolId
  }
  
  // Get day name
  const getDayName = () => {
    const today = new Date()
    return today.toLocaleDateString('en-US', { weekday: 'long' })
  }
  
  return (
    <div className="app">
      <header>
        <h1>Government of Punjab</h1>
      </header>
      <div className="container">
        {/* Loading Overlay */}
        {loading && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 9999
          }}>
            <div style={{
              backgroundColor: 'white',
              padding: '20px',
              borderRadius: '8px',
              textAlign: 'center'
            }}>
              <div className="loading">
                <i className="fas fa-spinner fa-spin" style={{ fontSize: '2rem', color: 'var(--primary-color)' }}></i>
                <p style={{ marginTop: '10px' }}>Processing...</p>
              </div>
            </div>
          </div>
        )}
        {/* Landing Page */}
        {currentView === 'landing' && (
          <section className="card">
            <h2>School Management System</h2>
            <p>Select your role to continue</p>
            <div className="grid" style={{ marginTop: '30px' }}>
              <div className="card" style={{ textAlign: 'center' }}>
                <i className="fas fa-user-shield" style={{ fontSize: '3rem', color: 'var(--primary-color)', marginBottom: '15px' }}></i>
                <h3>Administrator</h3>
                <p>Manage schools, principals, and school admins</p>
                <button 
                  className="btn btn-block" 
                  onClick={() => showSection('admin-login')}
                  aria-label="Login as Administrator"
                >
                  <i className="fas fa-sign-in-alt"></i> Login as Admin
                </button>
              </div>
              <div className="card" style={{ textAlign: 'center' }}>
                <i className="fas fa-school" style={{ fontSize: '3rem', color: 'var(--primary-color)', marginBottom: '15px' }}></i>
                <h3>School Staff</h3>
                <p>Access school-specific dashboards</p>
                <button 
                  className="btn btn-block" 
                  onClick={() => showSection('school-selection')}
                  aria-label="Login as School Staff"
                >
                  <i className="fas fa-sign-in-alt"></i> Login as School
                </button>
              </div>
            </div>
          </section>
        )}
        {/* Admin Login */}
        {currentView === 'admin-login' && (
          <section className="card">
            <h2>Admin Login</h2>
            {loginError && (
              <div className="alert alert-danger">
                <i className="fas fa-exclamation-circle"></i>
                Invalid ID or password. Please try again.
              </div>
            )}
            <form onSubmit={(e) => handleLogin(e, 'admin')}>
              <div className="form-group">
                <label htmlFor="admin-id">Admin ID</label>
                <input
                  type="text"
                  id="admin-id"
                  className="form-control"
                  value={adminId}
                  onChange={(e) => setAdminId(e.target.value)}
                  required
                  placeholder="Enter your admin ID"
                  aria-required="true"
                />
              </div>
              <div className="form-group">
                <label htmlFor="admin-password">Password</label>
                <input
                  type="password"
                  id="admin-password"
                  className="form-control"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  required
                  placeholder="Enter your password"
                  aria-required="true"
                />
              </div>
              <div className="btn-group">
                <button type="submit" className="btn" disabled={loading}>
                  <i className="fas fa-sign-in-alt"></i> Login
                </button>
                <button 
                  type="button" 
                  className="btn btn-secondary" 
                  onClick={() => showSection('landing')}
                  disabled={loading}
                >
                  <i className="fas fa-arrow-left"></i> Back
                </button>
              </div>
            </form>
          </section>
        )}
        {/* Admin Dashboard */}
        {currentView === 'admin-dashboard' && (
          <div>
            <div className="dashboard-header">
              <h2>Admin Dashboard</h2>
              <div className="user-info">
                <span><i className="fas fa-user-shield"></i> Administrator</span>
                <button className="btn btn-secondary" onClick={logout}>
                  <i className="fas fa-sign-out-alt"></i> Logout
                </button>
              </div>
            </div>
            
            <div className="grid">
              <div className="card">
                <h3><i className="fas fa-user-tie"></i> Create Principal Account</h3>
                <p>Create a principal account for a school with login credentials</p>
                <button 
                  className="btn btn-block" 
                  onClick={() => showSection('create-principal')}
                  aria-label="Create Principal Account"
                >
                  <i className="fas fa-plus"></i> Create Principal
                </button>
              </div>
              
              <div className="card">
                <h3><i className="fas fa-user-cog"></i> Create School Admin Account</h3>
                <p>Create a school admin account for a school with login credentials</p>
                <button 
                  className="btn btn-block" 
                  onClick={() => showSection('create-school-admin')}
                  aria-label="Create School Admin Account"
                >
                  <i className="fas fa-plus"></i> Create School Admin
                </button>
              </div>
              
              <div className="card">
                <h3><i className="fas fa-plus-circle"></i> Add School</h3>
                <p>Register a new school in the system</p>
                <button 
                  className="btn btn-block" 
                  onClick={() => showSection('add-school')}
                  aria-label="Add New School"
                >
                  <i className="fas fa-plus"></i> Add School
                </button>
              </div>
              
              <div className="card">
                <h3><i className="fas fa-minus-circle"></i> Delete School</h3>
                <p>Remove a school from the system</p>
                <button 
                  className="btn btn-block" 
                  onClick={() => showSection('delete-school')}
                  aria-label="Delete School"
                >
                  <i className="fas fa-trash"></i> Delete School
                </button>
              </div>
            </div>
          </div>
        )}
        {/* Create Principal Form */}
        {currentView === 'create-principal' && (
          <section className="card">
            <h2>Create Principal Account</h2>
            <form onSubmit={(e) => handleFormSubmit(e, 'createPrincipal')}>
              <div className="form-group">
                <label htmlFor="principal-name">Principal Name</label>
                <input
                  type="text"
                  id="principal-name"
                  className="form-control"
                  required
                  placeholder="Enter principal's full name"
                  aria-required="true"
                />
              </div>
              <div className="form-group">
                <label htmlFor="principal-school">School Registration Number</label>
                <select
                  id="principal-school"
                  className="form-control"
                  required
                  aria-required="true"
                >
                  <option value="">Select School</option>
                  <option value="SCH001">SCH001 - Government High School</option>
                  <option value="SCH002">SCH002 - Girls High School</option>
                </select>
              </div>
              <div className="card" style={{ backgroundColor: '#f8f9fa', border: '1px solid #e9ecef', marginTop: '20px' }}>
                <h4>Login Credentials</h4>
                <p>The system will automatically generate a unique login ID and password for the principal. These will be displayed after creation.</p>
              </div>
              <div className="btn-group">
                <button type="submit" className="btn" disabled={loading}>
                  <i className="fas fa-save"></i> Create Account
                </button>
                <button 
                  type="button" 
                  className="btn btn-secondary" 
                  onClick={() => showSection('admin-dashboard')}
                  disabled={loading}
                >
                  <i className="fas fa-times"></i> Cancel
                </button>
              </div>
            </form>
          </section>
        )}
        {/* Create School Admin Form */}
        {currentView === 'create-school-admin' && (
          <section className="card">
            <h2>Create School Admin Account</h2>
            <form onSubmit={(e) => handleFormSubmit(e, 'createSchoolAdmin')}>
              <div className="form-group">
                <label htmlFor="admin-name">Admin Name</label>
                <input
                  type="text"
                  id="admin-name"
                  className="form-control"
                  required
                  placeholder="Enter admin's full name"
                  aria-required="true"
                />
              </div>
              <div className="form-group">
                <label htmlFor="admin-school">School Registration Number</label>
                <select
                  id="admin-school"
                  className="form-control"
                  required
                  aria-required="true"
                >
                  <option value="">Select School</option>
                  <option value="SCH001">SCH001 - Government High School</option>
                  <option value="SCH002">SCH002 - Girls High School</option>
                </select>
              </div>
              <div className="card" style={{ backgroundColor: '#f8f9fa', border: '1px solid #e9ecef', marginTop: '20px' }}>
                <h4>Login Credentials</h4>
                <p>The system will automatically generate a unique login ID and password for the school admin. These will be displayed after creation.</p>
              </div>
              <div className="btn-group">
                <button type="submit" className="btn" disabled={loading}>
                  <i className="fas fa-save"></i> Create Account
                </button>
                <button 
                  type="button" 
                  className="btn btn-secondary" 
                  onClick={() => showSection('admin-dashboard')}
                  disabled={loading}
                >
                  <i className="fas fa-times"></i> Cancel
                </button>
              </div>
            </form>
          </section>
        )}
        {/* Add School Form */}
        {currentView === 'add-school' && (
          <section className="card">
            <h2>Add New School</h2>
            <form onSubmit={(e) => handleFormSubmit(e, 'addSchool')}>
              <div className="form-row">
                <div className="form-col">
                  <div className="form-group">
                    <label htmlFor="school-reg-id">School Registration ID</label>
                    <input
                      type="text"
                      id="school-reg-id"
                      className="form-control"
                      required
                      placeholder="Enter registration ID"
                      aria-required="true"
                    />
                  </div>
                </div>
                <div className="form-col">
                  <div className="form-group">
                    <label htmlFor="school-name">School Name</label>
                    <input
                      type="text"
                      id="school-name"
                      className="form-control"
                      required
                      placeholder="Enter school name"
                      aria-required="true"
                    />
                  </div>
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="school-address">School Address</label>
                <textarea
                  id="school-address"
                  className="form-control"
                  rows="3"
                  required
                  placeholder="Enter full address"
                  aria-required="true"
                ></textarea>
              </div>
              <div className="btn-group">
                <button type="submit" className="btn" disabled={loading}>
                  <i className="fas fa-save"></i> Add School
                </button>
                <button 
                  type="button" 
                  className="btn btn-secondary" 
                  onClick={() => showSection('admin-dashboard')}
                  disabled={loading}
                >
                  <i className="fas fa-times"></i> Cancel
                </button>
              </div>
            </form>
          </section>
        )}
        {/* Delete School Form */}
        {currentView === 'delete-school' && (
          <section className="card">
            <h2>Delete School</h2>
            <form onSubmit={(e) => handleFormSubmit(e, 'deleteSchool')}>
              <div className="form-group">
                <label htmlFor="delete-school-id">School Registration ID</label>
                <select
                  id="delete-school-id"
                  className="form-control"
                  required
                  aria-required="true"
                >
                  <option value="">Select School to Delete</option>
                  <option value="SCH001">SCH001 - Government High School</option>
                  <option value="SCH002">SCH002 - Girls High School</option>
                </select>
              </div>
              <div className="btn-group">
                <button type="submit" className="btn btn-danger" disabled={loading}>
                  <i className="fas fa-trash"></i> Delete School
                </button>
                <button 
                  type="button" 
                  className="btn btn-secondary" 
                  onClick={() => showSection('admin-dashboard')}
                  disabled={loading}
                >
                  <i className="fas fa-times"></i> Cancel
                </button>
              </div>
            </form>
          </section>
        )}
        {/* School Selection */}
        {currentView === 'school-selection' && (
          <section className="card">
            <h2>Select Your School</h2>
            <div className="form-group">
              <label htmlFor="school-select">Choose School</label>
              <select
                id="school-select"
                className="form-control"
                value={selectedSchool}
                onChange={(e) => setSelectedSchool(e.target.value)}
                aria-required="true"
              >
                <option value="">Select School</option>
                <option value="SCH001">SCH001 - Government High School</option>
                <option value="SCH002">SCH002 - Girls High School</option>
              </select>
            </div>
            
            {selectedSchool && (
              <div className="card" style={{ marginTop: '20px', backgroundColor: '#f8f9fa', border: '1px solid #e9ecef' }}>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
                  <i className="fas fa-school" style={{ fontSize: '2rem', color: 'var(--primary-color)', marginRight: '15px' }}></i>
                  <div>
                    <h3 style={{ margin: '0', fontSize: '1.2rem' }}>{getSchoolName(selectedSchool)}</h3>
                    <p style={{ margin: '0', color: '#6c757d' }}>{selectedSchool}</p>
                  </div>
                </div>
                <button 
                  className="btn btn-block" 
                  onClick={showRoleSelection}
                >
                  <i className="fas fa-arrow-right"></i> Continue to Role Selection
                </button>
              </div>
            )}
            
            {selectedRole === 'role-selection' && (
              <div>
                <h3>Select Your Role</h3>
                <div className="grid" style={{ marginTop: '20px' }}>
                  <div className="card" style={{ textAlign: 'center' }}>
                    <i className="fas fa-user-tie" style={{ fontSize: '2.5rem', color: 'var(--primary-color)', marginBottom: '15px' }}></i>
                    <h4>Principal</h4>
                    <button 
                      className="btn btn-block" 
                      onClick={() => showSection('principal-login')}
                      aria-label="Login as Principal"
                    >
                      <i className="fas fa-sign-in-alt"></i> Login as Principal
                    </button>
                  </div>
                  <div className="card" style={{ textAlign: 'center' }}>
                    <i className="fas fa-user-cog" style={{ fontSize: '2.5rem', color: 'var(--primary-color)', marginBottom: '15px' }}></i>
                    <h4>School Admin</h4>
                    <button 
                      className="btn btn-block" 
                      onClick={() => showSection('school-admin-login')}
                      aria-label="Login as School Admin"
                    >
                      <i className="fas fa-sign-in-alt"></i> Login as School Admin
                    </button>
                  </div>
                  <div className="card" style={{ textAlign: 'center' }}>
                    <i className="fas fa-chalkboard-teacher" style={{ fontSize: '2.5rem', color: 'var(--primary-color)', marginBottom: '15px' }}></i>
                    <h4>Teacher</h4>
                    <button 
                      className="btn btn-block" 
                      onClick={() => showSection('teacher-login')}
                      aria-label="Login as Teacher"
                    >
                      <i className="fas fa-sign-in-alt"></i> Login as Teacher
                    </button>
                  </div>
                </div>
              </div>
            )}
            
            <button 
              type="button" 
              className="btn btn-secondary btn-block" 
              onClick={() => showSection('landing')}
              style={{ marginTop: '20px' }}
            >
              <i className="fas fa-arrow-left"></i> Back
            </button>
          </section>
        )}
        {/* Principal Login */}
        {currentView === 'principal-login' && (
          <section className="card">
            <h2>Principal Login</h2>
            {loginError && (
              <div className="alert alert-danger">
                <i className="fas fa-exclamation-circle"></i>
                Invalid ID or password. Please try again.
              </div>
            )}
            <form onSubmit={(e) => handleLogin(e, 'principal')}>
              <div className="form-group">
                <label htmlFor="principal-id">Principal ID</label>
                <input
                  type="text"
                  id="principal-id"
                  className="form-control"
                  value={principalId}
                  onChange={(e) => setPrincipalId(e.target.value)}
                  required
                  placeholder="Enter your principal ID"
                  aria-required="true"
                />
              </div>
              <div className="form-group">
                <label htmlFor="principal-password">Password</label>
                <input
                  type="password"
                  id="principal-password"
                  className="form-control"
                  value={principalPassword}
                  onChange={(e) => setPrincipalPassword(e.target.value)}
                  required
                  placeholder="Enter your password"
                  aria-required="true"
                />
              </div>
              <div className="btn-group">
                <button type="submit" className="btn" disabled={loading}>
                  <i className="fas fa-sign-in-alt"></i> Login
                </button>
                <button 
                  type="button" 
                  className="btn btn-secondary" 
                  onClick={() => showSection('school-selection')}
                  disabled={loading}
                >
                  <i className="fas fa-arrow-left"></i> Back
                </button>
              </div>
            </form>
          </section>
        )}
        {/* Principal Dashboard */}
        {currentView === 'principal-dashboard' && (
          <div>
            <div className="dashboard-header">
              <div className="school-info">
                <img src="https://via.placeholder.com/60" alt="School Logo" className="school-logo" />
                <div className="school-details">
                  <h2>Government High School</h2>
                  <p>Registration ID: SCH001</p>
                </div>
              </div>
              <div className="user-info">
                <span><i className="fas fa-user-tie"></i> Dr. S. Sharma</span>
                <button className="btn btn-secondary" onClick={logout}>
                  <i className="fas fa-sign-out-alt"></i> Logout
                </button>
              </div>
            </div>
            
            <div className="tab-container">
              <div className="tabs">
                <div 
                  className={`tab ${activeTab === 'attendance-tab' ? 'active' : ''}`} 
                  onClick={(e) => openTab(e, 'attendance-tab')}
                  role="tab"
                  tabIndex="0"
                  aria-selected={activeTab === 'attendance-tab'}
                  onKeyPress={(e) => e.key === 'Enter' && openTab(e, 'attendance-tab')}
                >
                  <i className="fas fa-clipboard-list"></i> Attendance Management
                </div>
                <div 
                  className={`tab ${activeTab === 'midday-tab' ? 'active' : ''}`} 
                  onClick={(e) => openTab(e, 'midday-tab')}
                  role="tab"
                  tabIndex="0"
                  aria-selected={activeTab === 'midday-tab'}
                  onKeyPress={(e) => e.key === 'Enter' && openTab(e, 'midday-tab')}
                >
                  <i className="fas fa-utensils"></i> Midday Meal Tracking
                </div>
              </div>
              
              {activeTab === 'attendance-tab' && (
                <div className="tab-content">
                  <div className="card">
                    <h3>Class Attendance</h3>
                    <div className="form-row">
                      <div className="form-col">
                        <div className="form-group">
                          <label htmlFor="class-select">Select Class</label>
                          <select 
                            id="class-select" 
                            className="form-control"
                            value={selectedClass}
                            onChange={(e) => setSelectedClass(e.target.value)}
                          >
                            <option value="class1">Class 1</option>
                            <option value="class2">Class 2</option>
                            <option value="class3">Class 3</option>
                          </select>
                        </div>
                      </div>
                      <div className="form-col">
                        <div className="form-group">
                          <label htmlFor="month-select">Select Month</label>
                          <select 
                            id="month-select" 
                            className="form-control"
                            value={selectedMonth}
                            onChange={(e) => setSelectedMonth(e.target.value)}
                          >
                            <option value="january">January</option>
                            <option value="february">February</option>
                            <option value="march">March</option>
                          </select>
                        </div>
                      </div>
                    </div>
                    <div style={{ marginTop: '10px', fontSize: '0.9rem', color: '#6c757d' }}>
                      Showing {filteredAttendanceData.length} attendance records for {selectedClass} in {selectedMonth}
                    </div>
                  </div>
                  
                  <div className="card">
                    <h3>Attendance Sheet</h3>
                    <div className="table-responsive">
                      <table className="table">
                        <thead>
                          <tr>
                            <th>Date</th>
                            <th>Student Name</th>
                            <th>Roll No</th>
                            <th>Period</th>
                            <th>Status</th>
                            <th>Reason</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredAttendanceData.map((attendance) => (
                            <tr key={attendance.id}>
                              <td>{attendance.date}</td>
                              <td>{attendance.studentName}</td>
                              <td>{attendance.rollNo}</td>
                              <td>Period {attendance.period}</td>
                              <td>
                                {editingAttendance === attendance.id ? (
                                  <select
                                    name="status"
                                    value={editForm.status}
                                    onChange={handleEditFormChange}
                                    className="form-control"
                                  >
                                    <option value="Present">Present</option>
                                    <option value="Absent">Absent</option>
                                  </select>
                                ) : (
                                  <span className={`status-badge status-${attendance.status.toLowerCase()}`}>
                                    {attendance.status}
                                  </span>
                                )}
                              </td>
                              <td>
                                {editingAttendance === attendance.id ? (
                                  <input
                                    type="text"
                                    name="reason"
                                    value={editForm.reason}
                                    onChange={handleEditFormChange}
                                    className="form-control"
                                    placeholder="Reason for absence"
                                  />
                                ) : (
                                  attendance.reason || '-'
                                )}
                              </td>
                              <td>
                                {editingAttendance === attendance.id ? (
                                  <div className="btn-group">
                                    <button 
                                      className="btn btn-sm btn-success" 
                                      onClick={handleSaveEdit}
                                    >
                                      <i className="fas fa-check"></i> Save
                                    </button>
                                    <button 
                                      className="btn btn-sm btn-secondary" 
                                      onClick={handleCancelEdit}
                                    >
                                      <i className="fas fa-times"></i> Cancel
                                    </button>
                                  </div>
                                ) : (
                                  <div className="btn-group">
                                    <button 
                                      className="btn btn-sm btn-secondary" 
                                      onClick={() => handleEditClick(attendance)}
                                    >
                                      <i className="fas fa-edit"></i> Edit
                                    </button>
                                    <button 
                                      className="btn btn-sm btn-danger" 
                                      onClick={() => handleRemoveClick(attendance.id)}
                                    >
                                      <i className="fas fa-trash"></i> Remove
                                    </button>
                                  </div>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}
              
              {activeTab === 'midday-tab' && (
                <div className="tab-content">
                  <div className="card">
                    <h3>Weekly Midday Meal Attendance</h3>
                    <div className="table-responsive">
                      <table className="table">
                        <thead>
                          <tr>
                            <th>Class</th>
                            <th>Monday</th>
                            <th>Tuesday</th>
                            <th>Wednesday</th>
                            <th>Thursday</th>
                            <th>Friday</th>
                            <th>Weekly Average</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>Class 1</td>
                            <td>28</td>
                            <td>30</td>
                            <td>29</td>
                            <td>27</td>
                            <td>30</td>
                            <td>28.8</td>
                          </tr>
                          <tr>
                            <td>Class 2</td>
                            <td>32</td>
                            <td>31</td>
                            <td>33</td>
                            <td>30</td>
                            <td>32</td>
                            <td>31.6</td>
                          </tr>
                          <tr>
                            <td>Class 3</td>
                            <td>25</td>
                            <td>26</td>
                            <td>24</td>
                            <td>25</td>
                            <td>27</td>
                            <td>25.4</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <button 
                      className="btn btn-success" 
                      onClick={() => handleAction('downloadMiddayData')}
                      disabled={loading}
                    >
                      <i className="fas fa-download"></i> Download Data
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
        {/* School Admin Login */}
        {currentView === 'school-admin-login' && (
          <section className="card">
            <h2>School Admin Login</h2>
            {loginError && (
              <div className="alert alert-danger">
                <i className="fas fa-exclamation-circle"></i>
                Invalid ID or password. Please try again.
              </div>
            )}
            <form onSubmit={(e) => handleLogin(e, 'schoolAdmin')}>
              <div className="form-group">
                <label htmlFor="school-admin-id">Admin ID</label>
                <input
                  type="text"
                  id="school-admin-id"
                  className="form-control"
                  value={schoolAdminId}
                  onChange={(e) => setSchoolAdminId(e.target.value)}
                  required
                  placeholder="Enter your admin ID"
                  aria-required="true"
                />
              </div>
              <div className="form-group">
                <label htmlFor="school-admin-password">Password</label>
                <input
                  type="password"
                  id="school-admin-password"
                  className="form-control"
                  value={schoolAdminPassword}
                  onChange={(e) => setSchoolAdminPassword(e.target.value)}
                  required
                  placeholder="Enter your password"
                  aria-required="true"
                />
              </div>
              <div className="btn-group">
                <button type="submit" className="btn" disabled={loading}>
                  <i className="fas fa-sign-in-alt"></i> Login
                </button>
                <button 
                  type="button" 
                  className="btn btn-secondary" 
                  onClick={() => showSection('school-selection')}
                  disabled={loading}
                >
                  <i className="fas fa-arrow-left"></i> Back
                </button>
              </div>
            </form>
          </section>
        )}
        {/* School Admin Dashboard */}
        {currentView === 'school-admin-dashboard' && (
          <div>
            <div className="dashboard-header">
              <div className="school-info">
                <img src="https://via.placeholder.com/60" alt="School Logo" className="school-logo" />
                <div className="school-details">
                  <h2>Government High School</h2>
                  <p>Registration ID: SCH001</p>
                </div>
              </div>
              <div className="user-info">
                <span><i className="fas fa-user-cog"></i> Rajiv Verma</span>
                <button className="btn btn-secondary" onClick={logout}>
                  <i className="fas fa-sign-out-alt"></i> Logout
                </button>
              </div>
            </div>
            
            <div className="grid">
              <div className="card">
                <h3><i className="fas fa-user-plus"></i> Create Teacher Account</h3>
                <p>Add a new teacher to the school with login credentials</p>
                <button 
                  className="btn btn-block" 
                  onClick={() => showSection('create-teacher')}
                  aria-label="Create Teacher Account"
                >
                  <i className="fas fa-plus"></i> Create Teacher
                </button>
              </div>
              
              <div className="card">
                <h3><i className="fas fa-users"></i> Manage Teachers</h3>
                <p>View, edit or delete teacher accounts</p>
                <button 
                  className="btn btn-block" 
                  onClick={() => showSection('manage-teachers')}
                  aria-label="Manage Teachers"
                >
                  <i className="fas fa-cogs"></i> Manage Teachers
                </button>
              </div>
            </div>
          </div>
        )}
        {/* Create Teacher Form */}
        {currentView === 'create-teacher' && (
          <section className="card">
            <h2>Create Teacher Account</h2>
            <form onSubmit={(e) => handleFormSubmit(e, 'createTeacher')}>
              <div className="form-group">
                <label htmlFor="teacher-name">Teacher Name</label>
                <input
                  type="text"
                  id="teacher-name"
                  className="form-control"
                  required
                  placeholder="Enter teacher's full name"
                  aria-required="true"
                />
              </div>
              <div className="form-group">
                <label htmlFor="teacher-subject">Subject</label>
                <input
                  type="text"
                  id="teacher-subject"
                  className="form-control"
                  required
                  placeholder="Enter subject taught"
                  aria-required="true"
                />
              </div>
              <div className="form-group">
                <div className="checkbox-wrapper">
                  <input
                    type="checkbox"
                    id="is-class-teacher"
                    checked={isClassTeacher}
                    onChange={(e) => {
                      setIsClassTeacher(e.target.checked)
                      setShowClassTeacherField(e.target.checked)
                    }}
                  />
                  <label htmlFor="is-class-teacher">Appoint as Class Teacher</label>
                </div>
              </div>
              {showClassTeacherField && (
                <div className="form-group">
                  <label htmlFor="class-teacher-class">Class</label>
                  <select id="class-teacher-class" className="form-control">
                    <option value="Class 1">Class 1</option>
                    <option value="Class 2">Class 2</option>
                    <option value="Class 3">Class 3</option>
                  </select>
                </div>
              )}
              <div className="card" style={{ backgroundColor: '#f8f9fa', border: '1px solid #e9ecef', marginTop: '20px' }}>
                <h4>Login Credentials</h4>
                <p>The system will automatically generate a unique login ID and password for the teacher. These will be displayed after creation.</p>
              </div>
              <div className="btn-group">
                <button type="submit" className="btn" disabled={loading}>
                  <i className="fas fa-save"></i> Create Account
                </button>
                <button 
                  type="button" 
                  className="btn btn-secondary" 
                  onClick={() => showSection('school-admin-dashboard')}
                  disabled={loading}
                >
                  <i className="fas fa-times"></i> Cancel
                </button>
              </div>
            </form>
          </section>
        )}
        {/* Manage Teachers */}
        {currentView === 'manage-teachers' && (
          <section className="card">
            <h2>Manage Teachers</h2>
            <div className="table-responsive">
              <table className="table">
                <thead>
                  <tr>
                    <th>Teacher ID</th>
                    <th>Name</th>
                    <th>Subject</th>
                    <th>Class Teacher</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {teachers.map((teacher) => (
                    <tr key={teacher.id}>
                      <td>{teacher.id}</td>
                      <td>{teacher.name}</td>
                      <td>
                        {editingTeacherId === teacher.id ? (
                          <input
                            type="text"
                            name="subject"
                            className="form-control"
                            value={editTeacherForm.subject}
                            onChange={handleTeacherEditFormChange}
                          />
                        ) : (
                          teacher.subject
                        )}
                      </td>
                      <td>
                        {editingTeacherId === teacher.id ? (
                          <select
                            name="classTeacher"
                            className="form-control"
                            value={editTeacherForm.classTeacher}
                            onChange={handleTeacherEditFormChange}
                          >
                            <option value="-">Not a class teacher</option>
                            <option value="Class 1">Class 1</option>
                            <option value="Class 2">Class 2</option>
                            <option value="Class 3">Class 3</option>
                          </select>
                        ) : (
                          teacher.classTeacher
                        )}
                      </td>
                      <td>
                        {editingTeacherId === teacher.id ? (
                          <div className="btn-group">
                            <button 
                              className="btn btn-sm btn-success" 
                              onClick={handleSaveTeacherEdit}
                            >
                              <i className="fas fa-check"></i> Save
                            </button>
                            <button 
                              className="btn btn-sm btn-secondary" 
                              onClick={handleCancelTeacherEdit}
                            >
                              <i className="fas fa-times"></i> Cancel
                            </button>
                          </div>
                        ) : (
                          <div className="btn-group">
                            <button 
                              className="btn btn-sm btn-secondary" 
                              onClick={() => handleEditTeacher(teacher)}
                            >
                              <i className="fas fa-exchange-alt"></i> Change Role
                            </button>
                            <button 
                              className="btn btn-sm btn-danger" 
                              onClick={() => handleDeleteTeacher(teacher.id)}
                            >
                              <i className="fas fa-trash"></i> Delete
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <button 
              type="button" 
              className="btn btn-secondary btn-block" 
              onClick={() => showSection('school-admin-dashboard')}
            >
              <i className="fas fa-arrow-left"></i> Back to Dashboard
            </button>
          </section>
        )}
        {/* Teacher Login */}
        {currentView === 'teacher-login' && (
          <section className="card">
            <h2>Teacher Login</h2>
            {loginError && (
              <div className="alert alert-danger">
                <i className="fas fa-exclamation-circle"></i>
                Invalid ID or password. Please try again.
              </div>
            )}
            <form onSubmit={(e) => handleLogin(e, 'teacher')}>
              <div className="form-group">
                <label htmlFor="teacher-id">Teacher ID</label>
                <input
                  type="text"
                  id="teacher-id"
                  className="form-control"
                  value={teacherId}
                  onChange={(e) => setTeacherId(e.target.value)}
                  required
                  placeholder="Enter your teacher ID"
                  aria-required="true"
                />
              </div>
              <div className="form-group">
                <label htmlFor="teacher-password">Password</label>
                <input
                  type="password"
                  id="teacher-password"
                  className="form-control"
                  value={teacherPassword}
                  onChange={(e) => setTeacherPassword(e.target.value)}
                  required
                  placeholder="Enter your password"
                  aria-required="true"
                />
              </div>
              <div className="btn-group">
                <button type="submit" className="btn" disabled={loading}>
                  <i className="fas fa-sign-in-alt"></i> Login
                </button>
                <button 
                  type="button" 
                  className="btn btn-secondary" 
                  onClick={() => showSection('school-selection')}
                  disabled={loading}
                >
                  <i className="fas fa-arrow-left"></i> Back
                </button>
              </div>
            </form>
          </section>
        )}
        {/* Teacher Dashboard */}
        {currentView === 'teacher-dashboard' && (
          <div>
            <div className="dashboard-header">
              <div className="school-info">
                <img src="https://via.placeholder.com/60" alt="School Logo" className="school-logo" />
                <div className="school-details">
                  <h2>Government High School</h2>
                  <p>Registration ID: SCH001</p>
                </div>
              </div>
              <div className="user-info">
                <div>
                  <span><i className="fas fa-chalkboard-teacher"></i> Rajesh Kumar</span>
                  <div className="status-badge status-present" style={{ marginTop: '10px' }}>
                    <i className="fas fa-star"></i> Class Teacher of Class 1
                  </div>
                </div>
                <button className="btn btn-secondary" onClick={logout}>
                  <i className="fas fa-sign-out-alt"></i> Logout
                </button>
              </div>
            </div>
            
            <div className="tab-container">
              <div className="tabs">
                <div 
                  className={`tab ${activeTab === 'take-attendance-tab' ? 'active' : ''}`} 
                  onClick={(e) => openTab(e, 'take-attendance-tab')}
                  role="tab"
                  tabIndex="0"
                  aria-selected={activeTab === 'take-attendance-tab'}
                  onKeyPress={(e) => e.key === 'Enter' && openTab(e, 'take-attendance-tab')}
                >
                  <i className="fas fa-clipboard-check"></i> Take Attendance
                </div>
                <div 
                  className={`tab ${activeTab === 'student-registration-tab' ? 'active' : ''}`} 
                  onClick={(e) => openTab(e, 'student-registration-tab')}
                  role="tab"
                  tabIndex="0"
                  aria-selected={activeTab === 'student-registration-tab'}
                  onKeyPress={(e) => e.key === 'Enter' && openTab(e, 'student-registration-tab')}
                >
                  <i className="fas fa-user-plus"></i> Student Registration
                </div>
              </div>
              
              {activeTab === 'take-attendance-tab' && (
                <div className="tab-content">
                  <div className="card">
                    <h3>Your Today's Schedule - {getDayName()}</h3>
                    {getTeacherAssignmentsForToday().length > 0 ? (
                      <>
                        <div className="period-selector">
                          {getTeacherAssignmentsForToday().map((assignment, index) => (
                            <div 
                              key={index}
                              className={`period-btn ${selectedPeriod === assignment.period ? 'active' : ''}`} 
                              onClick={(e) => selectPeriod(e.target, assignment.period)}
                              role="button"
                              tabIndex="0"
                              onKeyPress={(e) => e.key === 'Enter' && selectPeriod(e.target, assignment.period)}
                            >
                              <div className="period-time">Period {assignment.period}</div>
                              <div className="period-details">
                                <div className="class-info">{assignment.class}</div>
                                <div className="subject-info">{assignment.subject}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                        
                        {filteredAttendanceData.length > 0 && (
                          <>
                            <div className="camera-container">
                              <div className="camera-placeholder">
                                <i className="fas fa-camera" style={{ fontSize: '3rem' }}></i>
                                <p>Camera View</p>
                                <p style={{ fontSize: '0.9rem', opacity: 0.7 }}>Click "Take Attendance Photo" to start</p>
                              </div>
                              <div className="offline-indicator hidden">
                                <i className="fas fa-wifi-slash"></i> Offline Mode
                              </div>
                            </div>
                            
                            <div className="camera-controls">
                              <button 
                                className="btn" 
                                onClick={() => handleAction('takeAttendancePhoto')}
                                disabled={loading}
                              >
                                <i className="fas fa-camera"></i> Take Attendance Photo
                              </button>
                              <button 
                                className="btn btn-secondary" 
                                onClick={() => handleAction('retakePhoto')}
                                disabled={loading}
                              >
                                <i className="fas fa-redo"></i> Retake
                              </button>
                              <button 
                                className="btn btn-success" 
                                onClick={() => handleAction('markAttendanceManually')}
                                disabled={loading}
                              >
                                <i className="fas fa-edit"></i> Mark Manually
                              </button>
                            </div>
                            
                            <div className="attendance-list">
                              <h4><i className="fas fa-list"></i> Attendance List</h4>
                              {getStudentsForClass().map((student) => (
                                <div className="attendance-item" key={student.id}>
                                  <img src={student.photo} alt={student.name} />
                                  <div className="attendance-info">
                                    <div><strong>{student.name}</strong> (Roll: {student.rollNo})</div>
                                    <div>{student.class}</div>
                                  </div>
                                  <div className="attendance-controls">
                                    <div className="checkbox-wrapper">
                                      <input type="checkbox" id={`attend-${student.id}`} defaultChecked />
                                      <label htmlFor={`attend-${student.id}`}>Present</label>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                            
                            <button 
                              className="btn btn-success btn-block" 
                              onClick={() => handleAction('submitAttendance')}
                              disabled={loading}
                            >
                              <i className="fas fa-check"></i> Submit Attendance
                            </button>
                          </>
                        )}
                      </>
                    ) : (
                      <div className="alert alert-danger">
                        <i className="fas fa-exclamation-circle"></i>
                        You don't have any classes assigned for today.
                      </div>
                    )}
                  </div>
                </div>
              )}
              
              {activeTab === 'student-registration-tab' && (
                <div className="tab-content">
                  <div className="card">
                    <h3>Student Registration</h3>
                    <form onSubmit={(e) => handleFormSubmit(e, 'registerStudent')}>
                      <div className="form-group">
                        <label htmlFor="student-name">Student Name</label>
                        <input
                          type="text"
                          id="student-name"
                          className="form-control"
                          required
                          placeholder="Enter student's full name"
                          aria-required="true"
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="student-roll">Roll Number</label>
                        <input
                          type="text"
                          id="student-roll"
                          className="form-control"
                          required
                          placeholder="Enter roll number"
                          aria-required="true"
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="student-class">Class</label>
                        <select id="student-class" className="form-control" required aria-required="true">
                          <option value="class1">Class 1</option>
                          <option value="class2">Class 2</option>
                          <option value="class3">Class 3</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label htmlFor="student-photo">Student Photo</label>
                        <input
                          type="file"
                          id="student-photo"
                          className="form-control"
                          accept="image/*"
                          required
                          aria-required="true"
                        />
                      </div>
                      <div className="btn-group">
                        <button type="submit" className="btn" disabled={loading}>
                          <i className="fas fa-user-plus"></i> Register Student
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
export default App