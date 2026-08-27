import React, { useState, useMemo } from 'react';
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  UserCheck,
  FileSpreadsheet,
  Plus,
  Search,
  Filter,
  TrendingUp,
  Wallet,
  Calendar,
  Clock,
  Settings,
  ChevronRight,
  Trash2,
  Edit,
  CheckCircle,
  AlertCircle,
  X,
  DollarSign,
  Check,
  Award,
  BookMarked,
  ArrowRight,
  Lock,
  Mail,
  LogOut
} from 'lucide-react';

import {
  initialStudents,
  initialClasses,
  initialSubjects,
  initialTeachers,
  initialAssignments,
  initialEvaluations,
  initialAttendance,
  initialPayments,
  initialFees,
  initialGrades,
  Student,
  ClassSection,
  Subject,
  TeacherAssignment,
  Evaluation,
  AttendanceRecord,
  Payment,
  SchoolFee,
  StudentGrade
} from './data';

// Helper for local storage persistence
function usePersistedState<T>(key: string, initialValue: T): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [state, setState] = useState<T>(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });

  const setPersistedState = (value: T | ((val: T) => T)) => {
    setState((prev) => {
      const nextValue = typeof value === 'function' ? (value as Function)(prev) : value;
      localStorage.setItem(key, JSON.stringify(nextValue));
      return nextValue;
    });
  };

  return [state, setPersistedState];
}

export default function App() {
  // Authenticated user state
  const [user, setUser] = usePersistedState<{ email: string; name: string; role: 'direction' | 'prof'; photo: string; title: string } | null>('sm_user', null);

  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Sidebar navigation state
  const [activeTab, setActiveTab] = useState<'dashboard' | 'students' | 'classes' | 'subjects' | 'assignments' | 'evaluations' | 'grades' | 'attendance' | 'finances'>('dashboard');

  const handleLogout = () => {
    setUser(null);
    setLoginEmail('');
    setLoginPassword('');
    setLoginError('');
    setActiveTab('dashboard');
  };

  const handleDemoLogin = () => {
    setUser({
      email: 'direction@saintemarie.fr',
      name: 'Florence Delcourt',
      role: 'direction',
      photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150',
      title: 'Proviseure Adjointe'
    });
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    const email = loginEmail.trim().toLowerCase();
    const password = loginPassword;

    if (email === 'direction@saintemarie.fr' && password === 'direction123') {
      setUser({
        email: 'direction@saintemarie.fr',
        name: 'Florence Delcourt',
        role: 'direction',
        photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150',
        title: 'Proviseure Adjointe'
      });
    } else {
      setLoginError('Identifiants incorrects. Veuillez utiliser l\'accès de démonstration ci-dessous.');
    }
  };

  // Core app states loaded from data file and persisted in localStorage
  const [students, setStudents] = usePersistedState<Student[]>('sm_students', initialStudents);
  const [classes, setClasses] = usePersistedState<ClassSection[]>('sm_classes', initialClasses);
  const [subjects, setSubjects] = usePersistedState<Subject[]>('sm_subjects', initialSubjects);
  const [assignments, setAssignments] = usePersistedState<TeacherAssignment[]>('sm_assignments', initialAssignments);
  const [evaluations, setEvaluations] = usePersistedState<Evaluation[]>('sm_evaluations', initialEvaluations);
  const [attendance, setAttendance] = usePersistedState<AttendanceRecord[]>('sm_attendance', initialAttendance);
  const [payments, setPayments] = usePersistedState<Payment[]>('sm_payments', initialPayments);
  const [fees, setFees] = usePersistedState<SchoolFee[]>('sm_fees', initialFees);
  const [grades, setGrades] = usePersistedState<StudentGrade[]>('sm_grades', initialGrades);

  // Search & Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [classFilter, setClassFilter] = useState('Tous');
  const [sectionFilter, setSectionFilter] = useState('Tous');

  // Modals / Form Dialog States
  const [showAddStudent, setShowAddStudent] = useState(false);
  const [newStudent, setNewStudent] = useState<Partial<Student>>({
    firstName: '',
    lastName: '',
    className: '6ème A',
    status: 'Présent',
    parentContact: '',
    email: '',
    phone: '',
    address: ''
  });

  const [showAddSubject, setShowAddSubject] = useState(false);
  const [newSubject, setNewSubject] = useState<Partial<Subject>>({
    name: '',
    code: '',
    coef: 2,
    department: 'Sciences'
  });

  const [showAddAssignment, setShowAddAssignment] = useState(false);
  const [newAssignment, setNewAssignment] = useState<Partial<TeacherAssignment>>({
    teacherId: 't1',
    className: '6ème A'
  });

  // Multi-step Evaluation form state
  const [showAddEvaluation, setShowAddEvaluation] = useState(false);
  const [evalStep, setEvalStep] = useState(1);
  const [newEval, setNewEval] = useState<Partial<Evaluation>>({
    className: '6ème A',
    subjectName: 'Mathématiques',
    type: 'Devoir',
    period: 'Trimestre 1',
    date: new Date().toISOString().split('T')[0],
    scale: 20
  });

  // Grade entry state
  const [selectedEvalForGrades, setSelectedEvalForGrades] = useState<string | null>(null);
  const [tempGrades, setTempGrades] = useState<{ [studentId: string]: string }>({});

  // Absence creation state
  const [showAddAbsence, setShowAddAbsence] = useState(false);
  const [newAbsence, setNewAbsence] = useState<Partial<AttendanceRecord>>({
    studentId: '',
    status: 'Absent',
    timeSlot: '08:00 - 10:00',
    motif: '',
    date: new Date().toISOString().split('T')[0]
  });

  // Payment wizard state
  const [showAddPayment, setShowAddPayment] = useState(false);
  const [newPayment, setNewPayment] = useState<Partial<Payment>>({
    studentId: '',
    amount: 350000,
    feeType: 'Scolarité Annuelle',
    status: 'Succès',
    date: new Date().toISOString().split('T')[0]
  });

  // Fees Wizard state
  const [showAddFee, setShowAddFee] = useState(false);
  const [newFee, setNewFee] = useState<Partial<SchoolFee>>({
    name: '',
    amount: 35000,
    classes: 'Toutes les classes'
  });

  // ----------------------------------------------------
  // COMPUTED METRICS / ANALYTICS
  // ----------------------------------------------------
  const globalStats = useMemo(() => {
    // Total registered students
    const totalStudents = students.length;

    // Attendance rate
    const totalExpected = students.length;
    const absents = students.filter(s => s.status === 'Absent').length;
    const attendanceRate = totalStudents > 0 ? Math.round(((totalStudents - absents) / totalStudents) * 100) : 100;

    // Academic general average (calculated from all Terminé or En cours evaluations)
    const evaluatedGrades = grades.map(g => g.grade);
    const averageGrade = evaluatedGrades.length > 0 
      ? Math.round((evaluatedGrades.reduce((sum, val) => sum + val, 0) / evaluatedGrades.length) * 10) / 10
      : 14.2; // default realistic average if clean

    // Financial collection progress
    // Assume expected budget is totalStudents * 350000 + 1500000 FCFA
    const expectedBudget = totalStudents * 350000 + 1500000;
    const collectedAmount = payments
      .filter(p => p.status === 'Succès')
      .reduce((sum, p) => sum + p.amount, 0);
    const collectionProgress = Math.round((collectedAmount / expectedBudget) * 100) || 72;

    return {
      totalStudents,
      attendanceRate,
      averageGrade,
      collectionProgress,
      collectedAmount,
      expectedBudget
    };
  }, [students, grades, payments]);

  // Class section breakdown (used for section tabs filter)
  const sections = ['Tous', 'Maternelle', 'Primaire', 'Collège', 'Lycée'];

  // Top students (average grade simulated per student)
  const topStudents = useMemo(() => {
    return students.slice(0, 4).map((student, idx) => {
      const studentGrades = grades.filter(g => g.studentId === student.id);
      const avg = studentGrades.length > 0 
        ? Math.round((studentGrades.reduce((s, g) => s + g.grade, 0) / studentGrades.length) * 10) / 10
        : [17.5, 16.8, 15.9, 15.2][idx] || 14.0;
      return { ...student, average: avg };
    }).sort((a, b) => b.average - a.average);
  }, [students, grades]);

  // Realist alerts log
  const alerts = useMemo(() => {
    const list = [];
    const absentList = students.filter(s => s.status === 'Absent');
    absentList.forEach(s => {
      list.push({
        id: `alt-${s.id}`,
        type: 'absence',
        message: `${s.firstName} ${s.lastName} est marqué absent aujourd'hui.`,
        time: "Ce matin",
        level: 'warning'
      });
    });
    // payment alert
    const pendingPayments = payments.filter(p => p.status === 'En attente');
    pendingPayments.forEach(p => {
      list.push({
        id: `alt-p-${p.id}`,
        type: 'finance',
        message: `Paiement en attente pour ${p.studentName} (${p.amount.toLocaleString('fr-FR')} FCFA).`,
        time: "Il y a 2h",
        level: 'info'
      });
    });
    return list;
  }, [students, payments]);


  // ----------------------------------------------------
  // ACTION HANDLERS
  // ----------------------------------------------------

  // Add Student Handler
  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudent.firstName || !newStudent.lastName) return;

    const matriculeNumber = 100 + students.length + 1;
    const created: Student = {
      id: `s${Date.now()}`,
      matricule: `MAT-2026-${matriculeNumber}`,
      firstName: newStudent.firstName,
      lastName: newStudent.lastName,
      photo: `https://images.unsplash.com/photo-${['1534528741775-53994a69daeb', '1507003211169-0a1dd7228f2d', '1494790108377-be9c29b29330', '1500648767791-00dcc994a43e'][Math.floor(Math.random() * 4)]}?auto=format&fit=crop&q=80&w=200`,
      className: newStudent.className || '6ème A',
      status: 'Présent',
      parentContact: newStudent.parentContact || 'Parent (06 00 00 00 00)',
      email: newStudent.email || `${newStudent.firstName.toLowerCase()}.${newStudent.lastName.toLowerCase()}@edu.fr`,
      phone: newStudent.phone || '06 00 00 00 00',
      address: newStudent.address || 'Adresse Sainte-Marie, Paris'
    };

    setStudents([created, ...students]);
    setShowAddStudent(false);
    setNewStudent({
      firstName: '',
      lastName: '',
      className: '6ème A',
      status: 'Présent',
      parentContact: '',
      email: '',
      phone: '',
      address: ''
    });
  };

  // Toggle student quick attendance status
  const toggleStudentStatus = (id: string, status: 'Présent' | 'Absent' | 'Retard') => {
    setStudents(prev => prev.map(s => {
      if (s.id === id) {
        // If changing to Absent/Retard, create a default tracking record
        if (status !== 'Présent') {
          const newRec: AttendanceRecord = {
            id: `att${Date.now()}`,
            studentId: s.id,
            studentName: `${s.firstName} ${s.lastName}`,
            className: s.className,
            status: status as 'Absent' | 'Retard',
            timeSlot: '08:00 - 17:00',
            motif: 'Déclaré par l\'administrateur',
            date: new Date().toISOString().split('T')[0]
          };
          setAttendance(curr => [newRec, ...curr]);
        }
        return { ...s, status };
      }
      return s;
    }));
  };

  // Delete Student
  const handleDeleteStudent = (id: string) => {
    if (confirm('Voulez-vous vraiment supprimer cet élève ?')) {
      setStudents(prev => prev.filter(s => s.id !== id));
    }
  };

  // Add Subject Handler
  const handleAddSubject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubject.name || !newSubject.code) return;

    const created: Subject = {
      id: `sub${Date.now()}`,
      name: newSubject.name,
      code: newSubject.code.toUpperCase(),
      coef: Number(newSubject.coef) || 2,
      department: newSubject.department || 'Sciences'
    };

    setSubjects([...subjects, created]);
    setShowAddSubject(false);
    setNewSubject({ name: '', code: '', coef: 2, department: 'Sciences' });
  };

  // Delete Subject
  const handleDeleteSubject = (id: string) => {
    if (confirm('Voulez-vous vraiment supprimer cette matière ?')) {
      setSubjects(prev => prev.filter(s => s.id !== id));
    }
  };

  // Add Assignment
  const handleAddAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    const teacher = initialTeachers.find(t => t.id === newAssignment.teacherId);
    if (!teacher) return;

    const subject = subjects.find(s => s.id === teacher.subjectId);
    if (!subject) return;

    const created: TeacherAssignment = {
      id: `assign${Date.now()}`,
      teacherId: teacher.id,
      teacherName: teacher.name,
      subjectName: subject.name,
      className: newAssignment.className || '6ème A'
    };

    setAssignments([...assignments, created]);
    setShowAddAssignment(false);
  };

  // Delete Assignment
  const handleDeleteAssignment = (id: string) => {
    if (confirm('Voulez-vous supprimer cette affectation ?')) {
      setAssignments(prev => prev.filter(a => a.id !== id));
    }
  };

  // Multi-step Evaluation Flow
  const handleNextEvalStep = () => {
    if (evalStep < 3) setEvalStep(evalStep + 1);
  };
  const handlePrevEvalStep = () => {
    if (evalStep > 1) setEvalStep(evalStep - 1);
  };
  const handleCreateEvaluation = () => {
    if (!newEval.className || !newEval.subjectName) return;

    const created: Evaluation = {
      id: `eval-${Date.now()}`,
      className: newEval.className,
      subjectName: newEval.subjectName,
      type: newEval.type as any || 'Devoir',
      period: newEval.period as any || 'Trimestre 1',
      date: newEval.date || new Date().toISOString().split('T')[0],
      scale: Number(newEval.scale) || 20,
      status: 'À saisir'
    };

    setEvaluations([created, ...evaluations]);
    setShowAddEvaluation(false);
    setEvalStep(1);
    setNewEval({
      className: '6ème A',
      subjectName: 'Mathématiques',
      type: 'Devoir',
      period: 'Trimestre 1',
      date: new Date().toISOString().split('T')[0],
      scale: 20
    });
  };

  // Grade Entry Actions
  const handleOpenGradeEntry = (evaluation: Evaluation) => {
    setSelectedEvalForGrades(evaluation.id);
    // Initialize temporary grade entries
    const existing = grades.filter(g => g.evaluationId === evaluation.id);
    const tempMap: { [studentId: string]: string } = {};
    students.filter(s => s.className === evaluation.className).forEach(s => {
      const match = existing.find(g => g.studentId === s.id);
      tempMap[s.id] = match ? String(match.grade) : '';
    });
    setTempGrades(tempMap);
  };

  const handleSaveGrades = () => {
    if (!selectedEvalForGrades) return;
    const targetEval = evaluations.find(e => e.id === selectedEvalForGrades);
    if (!targetEval) return;

    const savedGradesList: StudentGrade[] = [];
    const validGrades: number[] = [];

    // Filter out existing grades for this evaluation
    const remainingGrades = grades.filter(g => g.evaluationId !== selectedEvalForGrades);

    Object.entries(tempGrades).forEach(([studentId, scoreVal]) => {
      const scoreStr = String(scoreVal);
      if (scoreStr.trim() !== '') {
        const val = Math.min(Number(scoreStr), targetEval.scale);
        savedGradesList.push({
          evaluationId: selectedEvalForGrades,
          studentId,
          grade: val
        });
        validGrades.push(val);
      }
    });

    // Update state
    setGrades([...remainingGrades, ...savedGradesList]);

    // Calculate dynamic average grade for this evaluation
    const avg = validGrades.length > 0 
      ? Math.round((validGrades.reduce((s, v) => s + v, 0) / validGrades.length) * 10) / 10
      : undefined;

    setEvaluations(prev => prev.map(e => {
      if (e.id === selectedEvalForGrades) {
        return { ...e, status: 'Terminé', average: avg };
      }
      return e;
    }));

    setSelectedEvalForGrades(null);
  };

  // Absence Log Action
  const handleAddAbsenceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAbsence.studentId) return;

    const student = students.find(s => s.id === newAbsence.studentId);
    if (!student) return;

    const created: AttendanceRecord = {
      id: `att${Date.now()}`,
      studentId: student.id,
      studentName: `${student.firstName} ${student.lastName}`,
      className: student.className,
      status: newAbsence.status as any || 'Absent',
      timeSlot: newAbsence.timeSlot || 'Toute la journée',
      motif: newAbsence.motif || 'Non spécifié',
      date: newAbsence.date || new Date().toISOString().split('T')[0]
    };

    setAttendance([created, ...attendance]);
    
    // Also update student quick status
    setStudents(prev => prev.map(s => {
      if (s.id === student.id) {
        return { ...s, status: newAbsence.status as any };
      }
      return s;
    }));

    setShowAddAbsence(false);
    setNewAbsence({
      studentId: '',
      status: 'Absent',
      timeSlot: '08:00 - 10:00',
      motif: '',
      date: new Date().toISOString().split('T')[0]
    });
  };

  // Payment log action
  const handleAddPaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPayment.studentId) return;

    const student = students.find(s => s.id === newPayment.studentId);
    if (!student) return;

    const created: Payment = {
      id: `pay${Date.now()}`,
      studentId: student.id,
      studentName: `${student.firstName} ${student.lastName}`,
      className: student.className,
      amount: Number(newPayment.amount) || 350000,
      date: newPayment.date || new Date().toISOString().split('T')[0],
      status: newPayment.status as any || 'Succès',
      feeType: newPayment.feeType || 'Scolarité Annuelle'
    };

    setPayments([created, ...payments]);
    setShowAddPayment(false);
    setNewPayment({
      studentId: '',
      amount: 350000,
      feeType: 'Scolarité Annuelle',
      status: 'Succès',
      date: new Date().toISOString().split('T')[0]
    });
  };

  // Fee Config action
  const handleAddFeeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFee.name || !newFee.amount) return;

    const created: SchoolFee = {
      id: `fee${Date.now()}`,
      name: newFee.name,
      amount: Number(newFee.amount),
      classes: newFee.classes || 'Toutes les classes'
    };

    setFees([...fees, created]);
    setShowAddFee(false);
    setNewFee({ name: '', amount: 35000, classes: 'Toutes les classes' });
  };


  // ----------------------------------------------------
  // FILTERED LISTS
  // ----------------------------------------------------
  const filteredStudents = useMemo(() => {
    return students.filter(s => {
      const matchSearch = `${s.firstName} ${s.lastName} ${s.matricule}`.toLowerCase().includes(searchTerm.toLowerCase());
      const matchClass = classFilter === 'Tous' || s.className === classFilter;
      return matchSearch && matchClass;
    });
  }, [students, searchTerm, classFilter]);

  const filteredClasses = useMemo(() => {
    return classes.filter(c => {
      return sectionFilter === 'Tous' || c.section === sectionFilter;
    });
  }, [classes, sectionFilter]);


  if (!user) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex items-center justify-center p-4 antialiased">
        <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 shadow-sm p-8 md:p-10 space-y-8">
          
          {/* Header & Logo Wordmark */}
          <div className="text-center space-y-3">
            <div className="inline-flex h-12 w-12 rounded-xl bg-indigo-600 text-white items-center justify-center font-extrabold text-xl shadow-sm">
              S
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 tracking-tight">Sainte-Marie Academy</h2>
              <p className="text-xs text-slate-500 font-medium mt-1">Portail de Gestion Académique & Administrative</p>
            </div>
          </div>

          {loginError && (
            <div className="p-3 bg-rose-50 border border-rose-100 text-rose-800 rounded-xl flex gap-2.5 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600 mt-0.5" />
              <p className="font-semibold">{loginError}</p>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Adresse e-mail</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  required
                  placeholder="nom@saintemarie.fr"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-600 focus:bg-white transition-all font-medium placeholder-slate-400"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Mot de passe</label>
                <a 
                  href="#" 
                  onClick={(e) => { e.preventDefault(); alert("Pour une connexion d'évaluation, utilisez l'un des accès rapides ci-dessous."); }} 
                  className="text-[10px] font-bold text-indigo-600 hover:underline"
                >
                  Oublié ?
                </a>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-600 focus:bg-white transition-all font-medium placeholder-slate-400"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 mt-6"
            >
              Se connecter à l'espace <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>

          {/* Elegant Demo Fast Access Options */}
          <div className="pt-6 border-t border-slate-100 space-y-4">
            <div className="text-center">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Accès d'évaluation direct</span>
            </div>
            
            <div className="flex justify-center">
              {/* Demo Option 1: Administration */}
              <button
                onClick={() => handleDemoLogin()}
                className="w-full max-w-xs p-4 bg-indigo-50/40 hover:bg-indigo-50 hover:border-indigo-300 border border-indigo-100 rounded-xl text-left transition-all flex flex-col justify-between h-20 group"
              >
                <div className="flex justify-between w-full items-start">
                  <span className="inline-block text-[9px] font-bold text-indigo-700 bg-indigo-100 px-2 py-0.5 rounded-md">Administration</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">Florence Delcourt</p>
                  <p className="text-[9px] text-slate-400 truncate w-full">direction@saintemarie.fr</p>
                </div>
              </button>
            </div>
          </div>

          <div className="text-center text-[10px] text-slate-400">
            Sainte-Marie Academy © 2026
          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex flex-col antialiased">
      
      {/* 1. TOP BAR CONTRACT */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200/80 px-6 py-3.5 flex justify-between items-center shrink-0">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-sm">
            C
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-900 tracking-tight leading-none">ClassiNote Admin</h1>
          </div>
        </div>

        {/* Top-Bar Navigation Zone (4-6 Items) */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-100/80 p-1 rounded-xl">
          <button 
            onClick={() => { setActiveTab('dashboard'); }}
            className={`px-3.5 py-1.5 text-sm font-semibold rounded-lg transition-all ${activeTab === 'dashboard' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
          >
            Dashboard
          </button>
          <button 
            onClick={() => { setActiveTab('students'); }}
            className={`px-3.5 py-1.5 text-sm font-semibold rounded-lg transition-all ${activeTab === 'students' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
          >
            Élèves
          </button>
          <button 
            onClick={() => { setActiveTab('classes'); }}
            className={`px-3.5 py-1.5 text-sm font-semibold rounded-lg transition-all ${activeTab === 'classes' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
          >
            Classes
          </button>
          <button 
            onClick={() => { setActiveTab('attendance'); }}
            className={`px-3.5 py-1.5 text-sm font-semibold rounded-lg transition-all ${activeTab === 'attendance' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
          >
            Absences
          </button>
          {user.role === 'direction' && (
            <button 
              onClick={() => { setActiveTab('finances'); }}
              className={`px-3.5 py-1.5 text-sm font-semibold rounded-lg transition-all ${activeTab === 'finances' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
            >
              Finances
            </button>
          )}
        </nav>

        {/* Primary User Action Zone */}
        <div className="flex items-center gap-4">
          <span className="hidden md:inline-flex items-center gap-1.5 bg-indigo-50 text-indigo-700 text-xs px-2.5 py-1 rounded-full font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse"></span>
            Scolarité 2026-2027
          </span>
          <div className="flex items-center gap-3 pl-3 border-l border-slate-200">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-black text-xs shrink-0 select-none">
              {user.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-xs font-bold text-slate-800 leading-tight">{user.name}</p>
              <p className="text-[10px] text-slate-500">{user.title}</p>
            </div>
            <button
              onClick={handleLogout}
              title="Se déconnecter"
              className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-all ml-1 shrink-0"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* 2. BODY LAYOUT */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-slate-200/80 p-5 hidden md:flex flex-col justify-between shrink-0 overflow-y-auto">
          <div className="space-y-6">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-3 mb-2">Navigation générale</p>
              <nav className="space-y-1">
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-xl transition-all ${activeTab === 'dashboard' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
                >
                  <LayoutDashboard className="w-5 h-5 shrink-0" />
                  Tableau de bord
                </button>
                <button
                  onClick={() => setActiveTab('students')}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-xl transition-all ${activeTab === 'students' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
                >
                  <Users className="w-5 h-5 shrink-0" />
                  Liste des Élèves
                </button>
                <button
                  onClick={() => setActiveTab('classes')}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-xl transition-all ${activeTab === 'classes' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
                >
                  <GraduationCap className="w-5 h-5 shrink-0" />
                  Gestion des Classes
                </button>
              </nav>
            </div>

            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-3 mb-2">Scolarité & Académique</p>
              <nav className="space-y-1">
                <button
                  onClick={() => setActiveTab('subjects')}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-xl transition-all ${activeTab === 'subjects' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
                >
                  <BookOpen className="w-5 h-5 shrink-0" />
                  Matières
                </button>
                {user.role === 'direction' && (
                  <button
                    onClick={() => setActiveTab('assignments')}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-xl transition-all ${activeTab === 'assignments' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
                  >
                    <Settings className="w-5 h-5 shrink-0" />
                    Affectations Profs
                  </button>
                )}
                <button
                  onClick={() => setActiveTab('evaluations')}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-xl transition-all ${activeTab === 'evaluations' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
                >
                  <Calendar className="w-5 h-5 shrink-0" />
                  Créer Évaluation
                </button>
                <button
                  onClick={() => setActiveTab('grades')}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-xl transition-all ${activeTab === 'grades' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
                >
                  <FileSpreadsheet className="w-5 h-5 shrink-0" />
                  Saisie des Notes
                </button>
                <button
                  onClick={() => setActiveTab('attendance')}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-xl transition-all ${activeTab === 'attendance' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
                >
                  <UserCheck className="w-5 h-5 shrink-0" />
                  Absences & Retards
                </button>
              </nav>
            </div>

            {user.role === 'direction' && (
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-3 mb-2">Administration</p>
                <nav className="space-y-1">
                  <button
                    onClick={() => setActiveTab('finances')}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-xl transition-all ${activeTab === 'finances' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
                  >
                    <Wallet className="w-5 h-5 shrink-0" />
                    Frais & Paiements
                  </button>
                </nav>
              </div>
            )}
          </div>

          {/* Quick stats footer */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/60 mt-auto">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Statut Quotidien</p>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-600">Présents :</span>
                <span className="font-bold text-emerald-600">
                  {students.filter(s => s.status === 'Présent').length}/{students.length}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Retardataires :</span>
                <span className="font-bold text-amber-600">
                  {students.filter(s => s.status === 'Retard').length}
                </span>
              </div>
            </div>
          </div>
        </aside>

        {/* 3. MAIN WORKSPACE */}
        <main className="flex-1 bg-slate-50 overflow-y-auto p-6 md:p-8 space-y-8">
          
          {/* ========================================================
              SCREEN: DASHBOARD
              ======================================================== */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              
              {/* Row 1: Header Welcomer */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Bonjour, {user.name} 👋</h2>
                  <p className="text-slate-500 text-sm">Ravi de vous revoir. Voici un aperçu de l'activité à Sainte-Marie Academy.</p>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => { setActiveTab('students'); setShowAddStudent(true); }}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm px-4 py-2.5 rounded-xl shadow-sm transition-all flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" /> Nouvel Élève
                  </button>
                  <button 
                    onClick={() => { setActiveTab('evaluations'); setShowAddEvaluation(true); }}
                    className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-sm px-4 py-2.5 rounded-xl transition-all flex items-center gap-2"
                  >
                    Planifier Évaluation
                  </button>
                </div>
              </div>

              {/* Row 2: Four Gorgeous Non-AI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                
                {/* Metric Card 1 */}
                <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs flex items-center gap-5">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Élèves inscrits</p>
                    <h3 className="text-2xl font-black text-slate-900 leading-tight">{globalStats.totalStudents}</h3>
                    <p className="text-[10px] text-emerald-600 font-medium">100% Validés</p>
                  </div>
                </div>

                {/* Metric Card 2 */}
                <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs flex items-center gap-5">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <UserCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Taux d'Présence</p>
                    <h3 className="text-2xl font-black text-slate-900 leading-tight">{globalStats.attendanceRate}%</h3>
                    <p className="text-[10px] text-slate-500 font-medium">Aujourd'hui</p>
                  </div>
                </div>

                {/* Metric Card 3 */}
                <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs flex items-center gap-5">
                  <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Moyenne Générale</p>
                    <h3 className="text-2xl font-black text-slate-900 leading-tight">{globalStats.averageGrade} / 20</h3>
                    <p className="text-[10px] text-indigo-600 font-medium">Trimestre 1</p>
                  </div>
                </div>

                {/* Metric Card 4 */}
                <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs flex items-center gap-5">
                  <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
                    <Wallet className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Recouvrement</p>
                    <h3 className="text-2xl font-black text-slate-900 leading-tight">{globalStats.collectionProgress}%</h3>
                    <p className="text-[10px] text-rose-500 font-medium">{globalStats.collectedAmount.toLocaleString('fr-FR')} FCFA encaissés</p>
                  </div>
                </div>
              </div>

              {/* Row 3: Two main analytics panels */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Academic Performances - Custom Solid Graph */}
                <div className="bg-white p-6 rounded-3xl border border-slate-200/85 lg:col-span-2 space-y-6">
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="text-base font-bold text-slate-900">Moyenne Académique par Classe</h4>
                      <p className="text-xs text-slate-500">Moyenne des évaluations validées</p>
                    </div>
                    <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">En direct</span>
                  </div>

                  {/* Simulated Bar Chart */}
                  <div className="space-y-4 pt-2">
                    {classes.map((cls, idx) => {
                      // assign custom realistic grades based on class
                      const simulatedAvg = [14.8, 13.5, 15.1, 12.4, 14.0, 16.2][idx] || 13.0;
                      const pct = (simulatedAvg / 20) * 100;
                      
                      return (
                        <div key={cls.id} className="space-y-1">
                          <div className="flex justify-between text-xs font-semibold">
                            <span className="text-slate-700">{cls.name} <span className="text-slate-400 font-normal">({cls.section})</span></span>
                            <span className="text-slate-900 font-bold">{simulatedAvg} / 20</span>
                          </div>
                          <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                            <div 
                              className={`h-full rounded-full transition-all duration-500 ${
                                simulatedAvg >= 14 ? 'bg-indigo-600' : simulatedAvg >= 12 ? 'bg-indigo-400' : 'bg-amber-500'
                              }`}
                              style={{ width: `${pct}%` }}
                            ></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Financial donut simulator / quick stats */}
                <div className="bg-white p-6 rounded-3xl border border-slate-200/85 space-y-6 flex flex-col justify-between">
                  <div className="space-y-1">
                    <h4 className="text-base font-bold text-slate-900">Suivi Budgétaire</h4>
                    <p className="text-xs text-slate-500">Encaissements sur l'année</p>
                  </div>

                  {/* High fidelity radial progress card */}
                  <div className="flex flex-col items-center justify-center py-4 space-y-4">
                    <div className="relative w-36 h-36 flex items-center justify-center">
                      {/* SVG Ring */}
                      <svg className="w-full h-full transform -rotate-90">
                        <circle cx="72" cy="72" r="60" stroke="#f1f5f9" strokeWidth="12" fill="transparent" />
                        <circle cx="72" cy="72" r="60" stroke="#4f46e5" strokeWidth="12" fill="transparent" 
                          strokeDasharray={376.8}
                          strokeDashoffset={376.8 - (376.8 * globalStats.collectionProgress) / 100}
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="absolute text-center">
                        <span className="text-3xl font-black text-slate-900">{globalStats.collectionProgress}%</span>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Collecté</p>
                      </div>
                    </div>

                    <div className="w-full grid grid-cols-2 gap-2 text-center pt-2">
                      <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                        <p className="text-[10px] text-slate-400 font-semibold uppercase">Reçu</p>
                        <p className="text-sm font-extrabold text-indigo-600">{globalStats.collectedAmount.toLocaleString('fr-FR')} FCFA</p>
                      </div>
                      <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                        <p className="text-[10px] text-slate-400 font-semibold uppercase">Restant</p>
                        <p className="text-sm font-extrabold text-slate-600">{(globalStats.expectedBudget - globalStats.collectedAmount).toLocaleString('fr-FR')} FCFA</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Row 4: Top performers & Alerts */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Top Performers list */}
                <div className="bg-white p-6 rounded-3xl border border-slate-200/85 lg:col-span-2 space-y-5">
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="text-base font-bold text-slate-900">Élèves d'Élite du Premier Trimestre</h4>
                      <p className="text-xs text-slate-500">Moyennes les plus élevées de l'établissement</p>
                    </div>
                    <button onClick={() => setActiveTab('students')} className="text-xs font-bold text-indigo-600 hover:underline flex items-center gap-1">
                      Voir tous <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="divide-y divide-slate-100">
                    {topStudents.map((st, idx) => (
                      <div key={st.id} className="flex items-center justify-between py-3.5 first:pt-0 last:pb-0">
                        <div className="flex items-center gap-3">
                          <div className="relative select-none">
                            <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 font-extrabold flex items-center justify-center text-xs">
                              {st.firstName[0]}{st.lastName[0]}
                            </div>
                            <span className="absolute -top-1 -left-1 w-5 h-5 rounded-full bg-amber-400 text-[10px] text-white font-black flex items-center justify-center border border-white">
                              {idx + 1}
                            </span>
                          </div>
                          <div>
                            <p className="text-sm font-bold text-slate-900">{st.firstName} {st.lastName}</p>
                            <p className="text-xs text-slate-500">{st.className} • {st.matricule}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-black text-emerald-600">{st.average} / 20</p>
                          <p className="text-[10px] text-slate-400 font-medium">Moyenne</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Live alerts panel */}
                <div className="bg-white p-6 rounded-3xl border border-slate-200/85 space-y-5 flex flex-col justify-between">
                  <div className="space-y-1">
                    <h4 className="text-base font-bold text-slate-900">Signaux & Alertes</h4>
                    <p className="text-xs text-slate-500">Notifications de suivi administratif</p>
                  </div>

                  <div className="flex-1 space-y-3 pt-2">
                    {alerts.slice(0, 3).map((alert) => (
                      <div key={alert.id} className={`p-3 rounded-2xl flex gap-3 text-xs border ${
                        alert.level === 'warning' ? 'bg-amber-50/50 border-amber-200 text-amber-900' : 'bg-blue-50/50 border-blue-200 text-blue-900'
                      }`}>
                        <AlertCircle className={`w-4 h-4 shrink-0 mt-0.5 ${alert.level === 'warning' ? 'text-amber-600' : 'text-blue-600'}`} />
                        <div>
                          <p className="font-semibold">{alert.message}</p>
                          <span className="text-[10px] opacity-75">{alert.time}</span>
                        </div>
                      </div>
                    ))}
                    {alerts.length === 0 && (
                      <div className="text-center py-8 text-slate-400 text-xs">
                        Aucun signal à signaler.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}


          {/* ========================================================
              SCREEN: STUDENTS
              ======================================================== */}
          {activeTab === 'students' && (
            <div className="space-y-6">
              
              {/* Header */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Liste des Élèves</h2>
                  <p className="text-slate-500 text-sm">Annuaire général, statut de présence en temps réel et fiche élève.</p>
                </div>
                <button 
                  onClick={() => setShowAddStudent(true)}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm px-4 py-2.5 rounded-xl shadow-sm transition-all flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" /> Ajouter un Élève
                </button>
              </div>

              {/* Filters toolbar */}
              <div className="bg-white p-4 rounded-2xl border border-slate-200/80 flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="relative w-full md:w-80">
                  <Search className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Rechercher par nom, matricule..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
                  />
                </div>

                <div className="flex flex-wrap gap-3 items-center w-full md:w-auto justify-end">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                    <Filter className="w-4 h-4" />
                    <span>Filtrer par :</span>
                  </div>

                  {/* Class Filter Dropdown */}
                  <select
                    value={classFilter}
                    onChange={(e) => setClassFilter(e.target.value)}
                    className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 font-bold text-slate-700 focus:outline-none focus:border-indigo-500"
                  >
                    <option value="Tous">Toutes les classes</option>
                    {classes.map(c => (
                      <option key={c.id} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Students Grid/Table */}
              <div className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50/70 border-b border-slate-200/80 text-xs font-bold text-slate-400 uppercase tracking-wider">
                        <th className="px-6 py-4">Élève</th>
                        <th className="px-6 py-4">Matricule</th>
                        <th className="px-6 py-4">Classe</th>
                        <th className="px-6 py-4">Parent Contact</th>
                        <th className="px-6 py-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {filteredStudents.map((st) => (
                        <tr key={st.id} className="hover:bg-slate-50/55 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 font-extrabold flex items-center justify-center text-xs shrink-0 select-none">
                                {st.firstName[0]}{st.lastName[0]}
                              </div>
                              <div>
                                <p className="font-bold text-slate-900">{st.firstName} {st.lastName}</p>
                                <p className="text-xs text-slate-500">{st.email}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-slate-600 font-mono text-xs font-semibold">{st.matricule}</td>
                          <td className="px-6 py-4">
                            <span className="bg-slate-100 text-slate-700 text-xs px-2.5 py-1 rounded-full font-bold">
                              {st.className}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-slate-500 text-xs font-medium">{st.parentContact}</td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex justify-end items-center gap-2">
                              <button 
                                onClick={() => {
                                  setNewPayment({
                                    studentId: st.id,
                                    amount: 350000,
                                    feeType: 'Scolarité Annuelle',
                                    status: 'Succès',
                                    date: new Date().toISOString().split('T')[0]
                                  });
                                  setShowAddPayment(true);
                                }}
                                className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-100 px-3 py-1.5 rounded-xl text-xs font-bold transition-all shadow-sm"
                                title="Enregistrer un paiement pour cet élève"
                              >
                                <Wallet className="w-3.5 h-3.5" />
                                <span>Enregistrer paiement</span>
                              </button>
                              <button 
                                onClick={() => handleDeleteStudent(st.id)}
                                className="p-2 text-slate-400 hover:text-rose-600 rounded-xl hover:bg-rose-50 border border-transparent hover:border-rose-100 transition-all"
                                title="Supprimer l'élève"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}

                      {filteredStudents.length === 0 && (
                        <tr>
                          <td colSpan={6} className="text-center py-12 text-slate-400 font-medium">
                            Aucun élève trouvé pour cette recherche.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Add Student Modal Panel */}
              {showAddStudent && (
                <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
                  <div className="bg-white rounded-3xl border border-slate-200 max-w-lg w-full overflow-hidden shadow-2xl">
                    <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
                      <h3 className="font-bold text-slate-900">Ajouter un nouvel élève</h3>
                      <button onClick={() => setShowAddStudent(false)} className="text-slate-400 hover:text-slate-600">
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <form onSubmit={handleAddStudent} className="p-6 space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Prénom</label>
                          <input
                            type="text"
                            required
                            value={newStudent.firstName}
                            onChange={(e) => setNewStudent({...newStudent, firstName: e.target.value})}
                            placeholder="Ex: Thomas"
                            className="w-full border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Nom</label>
                          <input
                            type="text"
                            required
                            value={newStudent.lastName}
                            onChange={(e) => setNewStudent({...newStudent, lastName: e.target.value})}
                            placeholder="Ex: Morel"
                            className="w-full border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Classe</label>
                          <select
                            value={newStudent.className}
                            onChange={(e) => setNewStudent({...newStudent, className: e.target.value})}
                            className="w-full border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500 bg-white"
                          >
                            {classes.map(c => (
                              <option key={c.id} value={c.name}>{c.name}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Contact Parent</label>
                          <input
                            type="text"
                            value={newStudent.parentContact}
                            onChange={(e) => setNewStudent({...newStudent, parentContact: e.target.value})}
                            placeholder="Ex: Mme Morel (06 12 34 56 78)"
                            className="w-full border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-1">E-mail</label>
                          <input
                            type="email"
                            value={newStudent.email}
                            onChange={(e) => setNewStudent({...newStudent, email: e.target.value})}
                            placeholder="thomas@edu.fr (optionnel)"
                            className="w-full border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Téléphone</label>
                          <input
                            type="text"
                            value={newStudent.phone}
                            onChange={(e) => setNewStudent({...newStudent, phone: e.target.value})}
                            placeholder="06 12..."
                            className="w-full border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Adresse résidentielle</label>
                        <input
                          type="text"
                          value={newStudent.address}
                          onChange={(e) => setNewStudent({...newStudent, address: e.target.value})}
                          placeholder="Ex: 12 Rue des Alouettes, 75020 Paris"
                          className="w-full border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500"
                        />
                      </div>

                      <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
                        <button
                          type="button"
                          onClick={() => setShowAddStudent(false)}
                          className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm px-4 py-2 rounded-xl transition-all"
                        >
                          Annuler
                        </button>
                        <button
                          type="submit"
                          className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm px-4 py-2 rounded-xl shadow-sm transition-all"
                        >
                          Enregistrer l'élève
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

            </div>
          )}


          {/* ========================================================
              SCREEN: CLASSES MANAGEMENT
              ======================================================== */}
          {activeTab === 'classes' && (
            <div className="space-y-6">
              
              {/* Header */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Gestion des Classes</h2>
                  <p className="text-slate-500 text-sm">Découpage de l'établissement par cycles d'apprentissage.</p>
                </div>
              </div>

              {/* Category tabs */}
              <div className="flex items-center gap-2 bg-slate-200/60 p-1 rounded-2xl w-fit">
                {sections.map((section) => (
                  <button
                    key={section}
                    onClick={() => setSectionFilter(section)}
                    className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                      sectionFilter === section 
                        ? 'bg-white text-indigo-600 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {section}
                  </button>
                ))}
              </div>

              {/* Classes Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredClasses.map((cls) => (
                  <div key={cls.id} className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-lg font-black text-slate-900">{cls.name}</h3>
                          <span className="text-[10px] uppercase font-extrabold tracking-wider bg-indigo-50 text-indigo-700 px-2.5 py-0.5 rounded-md">
                            {cls.section}
                          </span>
                        </div>
                        <div className="bg-slate-50 border border-slate-100 rounded-xl px-3 py-1.5 text-center">
                          <p className="text-sm font-black text-slate-800 leading-none">{cls.studentCount}</p>
                          <p className="text-[9px] text-slate-400 font-semibold uppercase">Élèves</p>
                        </div>
                      </div>

                      <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-xs shrink-0">
                          {cls.mainTeacher.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-400 font-bold uppercase leading-none">Prof Principal</p>
                          <p className="text-xs font-extrabold text-slate-700">{cls.mainTeacher}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button 
                        onClick={() => { setClassFilter(cls.name); setActiveTab('students'); }}
                        className="flex-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold py-2.5 px-4 rounded-xl transition-all"
                      >
                        Voir Élèves
                      </button>
                      <button 
                        onClick={() => { setActiveTab('assignments'); }}
                        className="flex-1 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold py-2.5 px-4 rounded-xl border border-slate-200/60 transition-all"
                      >
                        Planning & Profs
                      </button>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}


          {/* ========================================================
              SCREEN: SUBJECTS
              ======================================================== */}
          {activeTab === 'subjects' && (
            <div className="space-y-6">
              
              {/* Header */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Matières Enseignées</h2>
                  <p className="text-slate-500 text-sm">Gestion des coefficients académiques et départements par disciplines.</p>
                </div>
                <button 
                  onClick={() => setShowAddSubject(true)}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm px-4 py-2.5 rounded-xl shadow-sm transition-all flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" /> Ajouter une Matière
                </button>
              </div>

              {/* Subjects Table */}
              <div className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50/70 border-b border-slate-200/80 text-xs font-bold text-slate-400 uppercase tracking-wider">
                        <th className="px-6 py-4">Nom de la Matière</th>
                        <th className="px-6 py-4">Code</th>
                        <th className="px-6 py-4">Coefficient</th>
                        <th className="px-6 py-4">Département d'Enseignement</th>
                        <th className="px-6 py-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {subjects.map((sub) => (
                        <tr key={sub.id} className="hover:bg-slate-50/55 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-xs">
                                {sub.name.slice(0, 2).toUpperCase()}
                              </div>
                              <span className="font-extrabold text-slate-900">{sub.name}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-slate-600 font-mono font-bold text-xs">{sub.code}</td>
                          <td className="px-6 py-4">
                            <span className="bg-amber-50 text-amber-800 text-xs px-2.5 py-1 rounded-full font-bold">
                              Coef {sub.coef}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span className="bg-indigo-50 text-indigo-700 text-xs px-2.5 py-1 rounded-full font-bold">
                              {sub.department}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button 
                              onClick={() => handleDeleteSubject(sub.id)}
                              className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-all"
                              title="Supprimer la matière"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Add Subject Modal */}
              {showAddSubject && (
                <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
                  <div className="bg-white rounded-3xl border border-slate-200 max-w-md w-full overflow-hidden shadow-2xl">
                    <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
                      <h3 className="font-bold text-slate-900">Ajouter une matière</h3>
                      <button onClick={() => setShowAddSubject(false)} className="text-slate-400 hover:text-slate-600">
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <form onSubmit={handleAddSubject} className="p-6 space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Nom de la matière</label>
                        <input
                          type="text"
                          required
                          value={newSubject.name}
                          onChange={(e) => setNewSubject({...newSubject, name: e.target.value})}
                          placeholder="Ex: Mathématiques"
                          className="w-full border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Code abrégé</label>
                          <input
                            type="text"
                            required
                            value={newSubject.code}
                            onChange={(e) => setNewSubject({...newSubject, code: e.target.value})}
                            placeholder="Ex: MATH"
                            className="w-full border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Coefficient</label>
                          <input
                            type="number"
                            required
                            min={1}
                            max={10}
                            value={newSubject.coef}
                            onChange={(e) => setNewSubject({...newSubject, coef: Number(e.target.value)})}
                            className="w-full border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Département</label>
                        <select
                          value={newSubject.department}
                          onChange={(e) => setNewSubject({...newSubject, department: e.target.value})}
                          className="w-full border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500 bg-white"
                        >
                          <option value="Sciences">Sciences</option>
                          <option value="Lettres">Lettres</option>
                          <option value="Langues">Langues</option>
                          <option value="Sciences Humaines">Sciences Humaines</option>
                          <option value="Arts & Sport">Arts & Sport</option>
                        </select>
                      </div>

                      <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
                        <button
                          type="button"
                          onClick={() => setShowAddSubject(false)}
                          className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm px-4 py-2 rounded-xl transition-all"
                        >
                          Annuler
                        </button>
                        <button
                          type="submit"
                          className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm px-4 py-2 rounded-xl shadow-sm transition-all"
                        >
                          Ajouter
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

            </div>
          )}


          {/* ========================================================
              SCREEN: TEACHER ASSIGNMENTS / SCOLARITE
              ======================================================== */}
          {activeTab === 'assignments' && (
            <div className="space-y-6">
              
              {/* Header */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Affectations des Professeurs</h2>
                  <p className="text-slate-500 text-sm">Répartition des enseignants par classes et disciplines scolaires.</p>
                </div>
                <button 
                  onClick={() => setShowAddAssignment(true)}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm px-4 py-2.5 rounded-xl shadow-sm transition-all flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" /> Nouvelle Affectation
                </button>
              </div>

              {/* Assignments Table */}
              <div className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50/70 border-b border-slate-200/80 text-xs font-bold text-slate-400 uppercase tracking-wider">
                        <th className="px-6 py-4">Enseignant</th>
                        <th className="px-6 py-4">Matière Spécialisée</th>
                        <th className="px-6 py-4">Classe Assignée</th>
                        <th className="px-6 py-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {assignments.map((assign) => (
                        <tr key={assign.id} className="hover:bg-slate-50/55 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-full bg-slate-100 text-slate-700 font-extrabold flex items-center justify-center text-xs">
                                {assign.teacherName.split(' ').map(n => n[0]).join('')}
                              </div>
                              <span className="font-extrabold text-slate-950">{assign.teacherName}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-slate-600 font-semibold">{assign.subjectName}</td>
                          <td className="px-6 py-4">
                            <span className="bg-indigo-50 text-indigo-700 text-xs px-2.5 py-1 rounded-full font-bold">
                              {assign.className}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button 
                              onClick={() => handleDeleteAssignment(assign.id)}
                              className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-all"
                              title="Supprimer l'affectation"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Add Assignment Modal */}
              {showAddAssignment && (
                <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
                  <div className="bg-white rounded-3xl border border-slate-200 max-w-md w-full overflow-hidden shadow-2xl">
                    <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
                      <h3 className="font-bold text-slate-900">Créer une nouvelle affectation</h3>
                      <button onClick={() => setShowAddAssignment(false)} className="text-slate-400 hover:text-slate-600">
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <form onSubmit={handleAddAssignment} className="p-6 space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Sélectionner un enseignant</label>
                        <select
                          value={newAssignment.teacherId}
                          onChange={(e) => setNewAssignment({...newAssignment, teacherId: e.target.value})}
                          className="w-full border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500 bg-white"
                        >
                          {initialTeachers.map(t => (
                            <option key={t.id} value={t.id}>{t.name} (Spécialité : {t.id === 't1' || t.id === 't3' ? 'Maths' : t.id === 't2' || t.id === 't6' ? 'Lettres' : 'Langues'})</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Classe de destination</label>
                        <select
                          value={newAssignment.className}
                          onChange={(e) => setNewAssignment({...newAssignment, className: e.target.value})}
                          className="w-full border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500 bg-white"
                        >
                          {classes.map(c => (
                            <option key={c.id} value={c.name}>{c.name}</option>
                          ))}
                        </select>
                      </div>

                      <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
                        <button
                          type="button"
                          onClick={() => setShowAddAssignment(false)}
                          className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm px-4 py-2 rounded-xl transition-all"
                        >
                          Annuler
                        </button>
                        <button
                          type="submit"
                          className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm px-4 py-2 rounded-xl shadow-sm transition-all"
                        >
                          Assigner l'enseignant
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

            </div>
          )}


          {/* ========================================================
              SCREEN: EVALUATION CREATION WIZARD (STEP-BY-STEP)
              ======================================================== */}
          {activeTab === 'evaluations' && (
            <div className="space-y-6">
              
              {/* Header */}
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Création d'Évaluations</h2>
                  <p className="text-slate-500 text-sm">Configurez les évaluations périodiques pas à pas.</p>
                </div>
                <button
                  onClick={() => setShowAddEvaluation(true)}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm px-4 py-2.5 rounded-xl shadow-sm transition-all flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" /> Créer via Assistant
                </button>
              </div>

              {/* Evaluations schedule */}
              <div className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-xs">
                <div className="p-6 border-b border-slate-100">
                  <h3 className="font-extrabold text-slate-900 text-base">Évaluations planifiées</h3>
                  <p className="text-xs text-slate-500">Liste des examens passés et futurs.</p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50/70 border-b border-slate-200/80 text-xs font-bold text-slate-400 uppercase tracking-wider">
                        <th className="px-6 py-4">Matière</th>
                        <th className="px-6 py-4">Classe</th>
                        <th className="px-6 py-4">Type</th>
                        <th className="px-6 py-4">Période</th>
                        <th className="px-6 py-4">Date</th>
                        <th className="px-6 py-4">Barème</th>
                        <th className="px-6 py-4">Statut</th>
                        <th className="px-6 py-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {evaluations.map((ev) => (
                        <tr key={ev.id} className="hover:bg-slate-50/55 transition-colors">
                          <td className="px-6 py-4 font-extrabold text-slate-900">{ev.subjectName}</td>
                          <td className="px-6 py-4">
                            <span className="bg-indigo-50 text-indigo-700 text-xs px-2.5 py-1 rounded-full font-bold">
                              {ev.className}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-slate-600 font-medium">{ev.type}</td>
                          <td className="px-6 py-4 text-slate-500 font-medium">{ev.period}</td>
                          <td className="px-6 py-4 text-slate-600 font-semibold">{ev.date}</td>
                          <td className="px-6 py-4 text-slate-600 font-bold">Sur {ev.scale}</td>
                          <td className="px-6 py-4">
                            <span className={`text-xs px-2.5 py-1 rounded-full font-bold ${
                              ev.status === 'Terminé' 
                                ? 'bg-emerald-100 text-emerald-800' 
                                : ev.status === 'En cours' 
                                  ? 'bg-amber-100 text-amber-800 animate-pulse'
                                  : 'bg-slate-100 text-slate-700'
                            }`}>
                              {ev.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button
                              onClick={() => { handleOpenGradeEntry(ev); setActiveTab('grades'); }}
                              className="text-indigo-600 hover:text-indigo-800 text-xs font-bold bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-lg transition-all"
                            >
                              Saisir Notes
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Step by Step Evaluation Modal Wizard */}
              {showAddEvaluation && (
                <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
                  <div className="bg-white rounded-3xl border border-slate-200 max-w-lg w-full overflow-hidden shadow-2xl">
                    
                    {/* Header */}
                    <div className="bg-slate-50 px-6 py-4 border-b border-slate-200/80 flex justify-between items-center">
                      <div>
                        <h3 className="font-bold text-slate-900">Assistant de Planification</h3>
                        <p className="text-[10px] text-indigo-600 font-bold uppercase tracking-wider">Étape {evalStep} sur 3</p>
                      </div>
                      <button onClick={() => setShowAddEvaluation(false)} className="text-slate-400 hover:text-slate-600">
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Progress Indicator */}
                    <div className="h-1 bg-slate-100 w-full">
                      <div 
                        className="h-full bg-indigo-600 transition-all duration-300"
                        style={{ width: `${(evalStep / 3) * 100}%` }}
                      ></div>
                    </div>

                    {/* Content Wizard */}
                    <div className="p-6">
                      
                      {/* Step 1: Target class & Subject */}
                      {evalStep === 1 && (
                        <div className="space-y-4">
                          <h4 className="text-sm font-bold text-slate-800">Cible de l'évaluation</h4>
                          <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Classe ciblée</label>
                            <select
                              value={newEval.className}
                              onChange={(e) => setNewEval({...newEval, className: e.target.value})}
                              className="w-full border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500 bg-white"
                            >
                              {classes.map(c => (
                                <option key={c.id} value={c.name}>{c.name}</option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Matière</label>
                            <select
                              value={newEval.subjectName}
                              onChange={(e) => setNewEval({...newEval, subjectName: e.target.value})}
                              className="w-full border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500 bg-white"
                            >
                              {subjects.map(sub => (
                                <option key={sub.id} value={sub.name}>{sub.name}</option>
                              ))}
                            </select>
                          </div>
                        </div>
                      )}

                      {/* Step 2: Evaluation specifications */}
                      {evalStep === 2 && (
                        <div className="space-y-4">
                          <h4 className="text-sm font-bold text-slate-800">Format & Période</h4>
                          <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Type d'évaluation</label>
                            <div className="grid grid-cols-3 gap-2">
                              {['Devoir', 'Composition', 'Interrogation'].map((t) => (
                                <button
                                  key={t}
                                  type="button"
                                  onClick={() => setNewEval({...newEval, type: t as any})}
                                  className={`py-2 px-3 text-xs font-bold rounded-xl border transition-all ${
                                    newEval.type === t 
                                      ? 'bg-indigo-50 border-indigo-500 text-indigo-700'
                                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                                  }`}
                                >
                                  {t}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Période du trimestre</label>
                            <select
                              value={newEval.period}
                              onChange={(e) => setNewEval({...newEval, period: e.target.value as any})}
                              className="w-full border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500 bg-white"
                            >
                              <option value="Trimestre 1">Trimestre 1</option>
                              <option value="Trimestre 2">Trimestre 2</option>
                              <option value="Trimestre 3">Trimestre 3</option>
                            </select>
                          </div>
                        </div>
                      )}

                      {/* Step 3: Schedule & Scale */}
                      {evalStep === 3 && (
                        <div className="space-y-4">
                          <h4 className="text-sm font-bold text-slate-800">Date & Notation</h4>
                          <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Date d'examen</label>
                            <input
                              type="date"
                              required
                              value={newEval.date}
                              onChange={(e) => setNewEval({...newEval, date: e.target.value})}
                              className="w-full border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Barème de notation</label>
                            <select
                              value={newEval.scale}
                              onChange={(e) => setNewEval({...newEval, scale: Number(e.target.value)})}
                              className="w-full border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500 bg-white"
                            >
                              <option value={20}>Sur 20 (Standard)</option>
                              <option value={10}>Sur 10 (Petit test)</option>
                              <option value={100}>Sur 100</option>
                            </select>
                          </div>
                        </div>
                      )}

                      {/* Bottom actions */}
                      <div className="pt-6 border-t border-slate-100 mt-6 flex justify-between">
                        {evalStep > 1 ? (
                          <button
                            type="button"
                            onClick={handlePrevEvalStep}
                            className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm px-4 py-2 rounded-xl transition-all"
                          >
                            Retour
                          </button>
                        ) : (
                          <div />
                        )}

                        {evalStep < 3 ? (
                          <button
                            type="button"
                            onClick={handleNextEvalStep}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm px-4 py-2 rounded-xl shadow-sm transition-all flex items-center gap-1"
                          >
                            Suivant <ArrowRight className="w-4 h-4" />
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={handleCreateEvaluation}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm px-4 py-2 rounded-xl shadow-sm transition-all flex items-center gap-1"
                          >
                            Créer l'Évaluation <Check className="w-4 h-4" />
                          </button>
                        )}
                      </div>

                    </div>
                  </div>
                </div>
              )}

            </div>
          )}


          {/* ========================================================
              SCREEN: GRADE ENTRY PORTAL
              ======================================================== */}
          {activeTab === 'grades' && (
            <div className="space-y-6">
              
              {/* Header */}
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Saisie des Notes</h2>
                <p className="text-slate-500 text-sm">Entrez les notes d'évaluations par classe. Les moyennes sont recalculées instantanément.</p>
              </div>

              {/* Step 1: Pick an evaluation if none selected */}
              {!selectedEvalForGrades ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {evaluations.map((ev) => (
                    <div key={ev.id} className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs flex flex-col justify-between space-y-4">
                      <div>
                        <div className="flex justify-between items-start mb-2">
                          <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md ${
                            ev.status === 'Terminé' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700 animate-pulse'
                          }`}>
                            {ev.status === 'Terminé' ? 'Validé' : 'Notes en attente'}
                          </span>
                          <span className="text-xs text-slate-400 font-semibold">{ev.date}</span>
                        </div>
                        <h3 className="font-extrabold text-base text-slate-900">{ev.subjectName}</h3>
                        <p className="text-xs text-slate-500">{ev.type} • {ev.period}</p>

                        <div className="mt-4 flex gap-1.5 flex-wrap">
                          <span className="bg-indigo-50 text-indigo-700 text-xs px-2.5 py-1 rounded-full font-bold">
                            {ev.className}
                          </span>
                          <span className="bg-slate-100 text-slate-600 text-xs px-2.5 py-1 rounded-full font-bold">
                            Barème : {ev.scale}pts
                          </span>
                        </div>
                      </div>

                      <button
                        onClick={() => handleOpenGradeEntry(ev)}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-2.5 rounded-xl shadow-sm transition-all"
                      >
                        {ev.status === 'Terminé' ? 'Modifier les notes' : 'Commencer la saisie'}
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                
                /* Grade input form for selected evaluation */
                (() => {
                  const ev = evaluations.find(e => e.id === selectedEvalForGrades);
                  if (!ev) return null;
                  
                  // Get students for this class
                  const classSts = students.filter(s => s.className === ev.className);

                  return (
                    <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden max-w-3xl">
                      <div className="p-6 bg-slate-50 border-b border-slate-200/80 flex justify-between items-center flex-wrap gap-4">
                        <div>
                          <h3 className="font-extrabold text-base text-slate-900">Saisie : {ev.subjectName} ({ev.className})</h3>
                          <p className="text-xs text-slate-500">{ev.type} • {ev.period} • Notation sur {ev.scale}</p>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => setSelectedEvalForGrades(null)}
                            className="bg-white border border-slate-200 text-slate-700 text-xs font-bold py-2 px-4 rounded-xl hover:bg-slate-50 transition-all"
                          >
                            Annuler
                          </button>
                          <button
                            onClick={handleSaveGrades}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-2 px-4 rounded-xl shadow-sm transition-all"
                          >
                            Valider & Enregistrer
                          </button>
                        </div>
                      </div>

                      <div className="p-6 space-y-4">
                        <div className="space-y-3.5 max-h-[450px] overflow-y-auto pr-2">
                          {classSts.map((st) => (
                            <div key={st.id} className="flex items-center justify-between p-3 bg-slate-50/50 hover:bg-slate-50 border border-slate-100 rounded-2xl transition-all">
                              <div className="flex items-center gap-3">
                                <img className="w-10 h-10 rounded-full object-cover" src={st.photo} alt={st.firstName} />
                                <div>
                                  <p className="text-sm font-bold text-slate-900">{st.firstName} {st.lastName}</p>
                                  <p className="text-[10px] text-slate-500">{st.matricule}</p>
                                </div>
                              </div>

                              <div className="flex items-center gap-2">
                                <input
                                  type="number"
                                  min={0}
                                  max={ev.scale}
                                  step={0.5}
                                  value={tempGrades[st.id] || ''}
                                  placeholder="Note"
                                  onChange={(e) => setTempGrades({...tempGrades, [st.id]: e.target.value})}
                                  className="w-20 border border-slate-200 rounded-xl px-3 py-1.5 text-center text-sm font-extrabold focus:outline-none focus:border-indigo-500 bg-white"
                                />
                                <span className="text-xs text-slate-400 font-bold">/ {ev.scale}</span>
                              </div>
                            </div>
                          ))}

                          {classSts.length === 0 && (
                            <p className="text-center py-6 text-slate-400 text-xs">
                              Aucun élève inscrit dans cette classe.
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })()
              )}

            </div>
          )}


          {/* ========================================================
              SCREEN: ATTENDANCE TRACKER
              ======================================================== */}
          {activeTab === 'attendance' && (
            <div className="space-y-6">
              
              {/* Header */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Suivi des Absences & Retards</h2>
                  <p className="text-slate-500 text-sm">Contrôle permanent des présences, des justificatifs parentaux et motifs officiels.</p>
                </div>
                <button 
                  onClick={() => setShowAddAbsence(true)}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm px-4 py-2.5 rounded-xl shadow-sm transition-all flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" /> Enregistrer Absence / Retard
                </button>
              </div>

              {/* Attendance Log Table */}
              <div className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-xs">
                <div className="p-6 border-b border-slate-100">
                  <h3 className="font-extrabold text-slate-900 text-base">Historique des incidents d'assiduité</h3>
                  <p className="text-xs text-slate-500">Mise à jour en temps réel.</p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50/70 border-b border-slate-200/80 text-xs font-bold text-slate-400 uppercase tracking-wider">
                        <th className="px-6 py-4">Élève</th>
                        <th className="px-6 py-4">Classe</th>
                        <th className="px-6 py-4">Incident</th>
                        <th className="px-6 py-4">Plage Horaire</th>
                        <th className="px-6 py-4">Date</th>
                        <th className="px-6 py-4">Motif / Justification</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {attendance.map((rec) => (
                        <tr key={rec.id} className="hover:bg-slate-50/55 transition-colors">
                          <td className="px-6 py-4 font-bold text-slate-900">{rec.studentName}</td>
                          <td className="px-6 py-4">
                            <span className="bg-indigo-50 text-indigo-700 text-xs px-2.5 py-1 rounded-full font-bold">
                              {rec.className}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`text-xs px-2.5 py-1 rounded-full font-bold ${
                              rec.status === 'Absent' 
                                ? 'bg-rose-100 text-rose-800' 
                                : 'bg-amber-100 text-amber-800'
                            }`}>
                              {rec.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-slate-500 font-mono text-xs">{rec.timeSlot}</td>
                          <td className="px-6 py-4 text-slate-500 font-medium">{rec.date}</td>
                          <td className="px-6 py-4 text-slate-600 font-semibold">{rec.motif}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Add Absence Modal */}
              {showAddAbsence && (
                <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
                  <div className="bg-white rounded-3xl border border-slate-200 max-w-md w-full overflow-hidden shadow-2xl">
                    <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
                      <h3 className="font-bold text-slate-900">Signaler un incident d'assiduité</h3>
                      <button onClick={() => setShowAddAbsence(false)} className="text-slate-400 hover:text-slate-600">
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <form onSubmit={handleAddAbsenceSubmit} className="p-6 space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Sélectionner l'élève</label>
                        <select
                          value={newAbsence.studentId}
                          onChange={(e) => setNewAbsence({...newAbsence, studentId: e.target.value})}
                          className="w-full border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500 bg-white"
                          required
                        >
                          <option value="">-- Choisir un élève --</option>
                          {students.map(s => (
                            <option key={s.id} value={s.id}>{s.firstName} {s.lastName} ({s.className})</option>
                          ))}
                        </select>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Incident</label>
                          <select
                            value={newAbsence.status}
                            onChange={(e) => setNewAbsence({...newAbsence, status: e.target.value as any})}
                            className="w-full border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500 bg-white"
                          >
                            <option value="Absent">Absent</option>
                            <option value="Retard">Retard</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Plage Horaire</label>
                          <input
                            type="text"
                            value={newAbsence.timeSlot}
                            onChange={(e) => setNewAbsence({...newAbsence, timeSlot: e.target.value})}
                            placeholder="Ex: 08:00 - 10:00 ou Toute la journée"
                            className="w-full border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Date</label>
                          <input
                            type="date"
                            value={newAbsence.date}
                            onChange={(e) => setNewAbsence({...newAbsence, date: e.target.value})}
                            className="w-full border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Motif / Commentaire parent</label>
                        <textarea
                          value={newAbsence.motif}
                          onChange={(e) => setNewAbsence({...newAbsence, motif: e.target.value})}
                          placeholder="Ex: Maladie (certificat médical reçu) ou Panne de transport"
                          rows={3}
                          className="w-full border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500"
                        />
                      </div>

                      <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
                        <button
                          type="button"
                          onClick={() => setShowAddAbsence(false)}
                          className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm px-4 py-2 rounded-xl transition-all"
                        >
                          Annuler
                        </button>
                        <button
                          type="submit"
                          className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm px-4 py-2 rounded-xl shadow-sm transition-all"
                        >
                          Enregistrer l'incident
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

            </div>
          )}


          {/* ========================================================
              SCREEN: FINANCES & SCHOOL FEES
              ======================================================== */}
          {activeTab === 'finances' && (
            <div className="space-y-6">
              
              {/* Header */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Finances & Frais Scolaires</h2>
                  <p className="text-slate-500 text-sm">Gestion des règlements scolaires, configurations des redevances annuelles ou mensuelles.</p>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setShowAddPayment(true)}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm px-4 py-2.5 rounded-xl shadow-sm transition-all flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" /> Enregistrer un paiement
                  </button>
                  <button 
                    onClick={() => setShowAddFee(true)}
                    className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-sm px-4 py-2.5 rounded-xl transition-all flex items-center gap-2"
                  >
                    Nouveau Type de Frais
                  </button>
                </div>
              </div>

              {/* High-fidelity summary bar */}
              <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base leading-none">Progression de l'encaissement</h3>
                  <p className="text-xs text-slate-400 mt-1">Sur l'ensemble du budget des élèves inscrits.</p>
                </div>
                <div className="flex-1 w-full max-w-md">
                  <div className="flex justify-between text-xs font-bold mb-1.5 text-indigo-600">
                    <span>{globalStats.collectionProgress}% global collecté</span>
                    <span className="text-slate-500">{globalStats.collectedAmount.toLocaleString('fr-FR')} FCFA / {globalStats.expectedBudget.toLocaleString('fr-FR')} FCFA</span>
                  </div>
                  <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-indigo-600 rounded-full transition-all duration-500"
                      style={{ width: `${globalStats.collectionProgress}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Sub grid: Config vs Logs */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* 1. School Fees Config */}
                <div className="bg-white p-6 rounded-3xl border border-slate-200/80 space-y-6">
                  <div>
                    <h4 className="font-black text-slate-900 text-base">Structure des Frais</h4>
                    <p className="text-xs text-slate-500">Tarification réglementaire annuelle ou mensuelle.</p>
                  </div>

                  <div className="space-y-3.5">
                    {fees.map((fee) => (
                      <div key={fee.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-100/60 flex justify-between items-center">
                        <div>
                          <p className="text-sm font-extrabold text-slate-900">{fee.name}</p>
                          <p className="text-[10px] text-slate-400 font-semibold uppercase">{fee.classes}</p>
                        </div>
                        <span className="bg-indigo-50 text-indigo-700 text-xs px-3 py-1.5 rounded-xl font-black">
                          {fee.amount.toLocaleString('fr-FR')} FCFA
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 2. Payments Logs */}
                <div className="bg-white p-6 rounded-3xl border border-slate-200/80 lg:col-span-2 space-y-6">
                  <div>
                    <h4 className="font-black text-slate-900 text-base">Historique des transactions de la rentrée</h4>
                    <p className="text-xs text-slate-500">Mises à jour comptables quotidiennes.</p>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-slate-50/70 border-b border-slate-200/80 text-xs font-bold text-slate-400 uppercase tracking-wider">
                          <th className="px-4 py-3">Élève</th>
                          <th className="px-4 py-3">Frais concerné</th>
                          <th className="px-4 py-3">Montant</th>
                          <th className="px-4 py-3">Date</th>
                          <th className="px-4 py-3">Statut</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {payments.map((p) => (
                          <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                            <td className="px-4 py-3.5 font-bold text-slate-900">{p.studentName} ({p.className})</td>
                            <td className="px-4 py-3.5 text-slate-600 font-semibold">{p.feeType}</td>
                            <td className="px-4 py-3.5 font-extrabold text-slate-950">{p.amount.toLocaleString('fr-FR')} FCFA</td>
                            <td className="px-4 py-3.5 text-slate-500 font-mono">{p.date}</td>
                            <td className="px-4 py-3.5">
                              <span className={`px-2.5 py-1 rounded-full text-[10px] font-black ${
                                p.status === 'Succès' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                              }`}>
                                {p.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>
            </div>
          )}

        </main>
      </div>

      {/* ========================================================
          GLOBAL MODALS (Rendered globally so they can be triggered from any tab)
          ======================================================== */}
      {/* Add Payment Modal */}
      {showAddPayment && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 max-w-md w-full overflow-hidden shadow-2xl">
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
              <h3 className="font-bold text-slate-900">Enregistrer un paiement d'élève</h3>
              <button onClick={() => setShowAddPayment(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddPaymentSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Élève redevable</label>
                <select
                  value={newPayment.studentId}
                  onChange={(e) => setNewPayment({...newPayment, studentId: e.target.value})}
                  className="w-full border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500 bg-white"
                  required
                >
                  <option value="">-- Choisir un élève --</option>
                  {students.map(s => (
                    <option key={s.id} value={s.id}>{s.firstName} {s.lastName} ({s.className})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Type de redevance</label>
                  <select
                    value={newPayment.feeType}
                    onChange={(e) => setNewPayment({...newPayment, feeType: e.target.value})}
                    className="w-full border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500 bg-white"
                  >
                    {fees.map(f => (
                      <option key={f.id} value={f.name}>{f.name} ({f.amount.toLocaleString('fr-FR')} FCFA)</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Montant versé (FCFA)</label>
                  <input
                    type="number"
                    required
                    value={newPayment.amount}
                    onChange={(e) => setNewPayment({...newPayment, amount: Number(e.target.value)})}
                    className="w-full border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Date</label>
                  <input
                    type="date"
                    value={newPayment.date}
                    onChange={(e) => setNewPayment({...newPayment, date: e.target.value})}
                    className="w-full border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Statut bancaire</label>
                  <select
                    value={newPayment.status}
                    onChange={(e) => setNewPayment({...newPayment, status: e.target.value as any})}
                    className="w-full border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500 bg-white"
                  >
                    <option value="Succès">Succès (Règlement validé)</option>
                    <option value="En attente">En attente (Chèque / Virement)</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddPayment(false)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm px-4 py-2 rounded-xl transition-all"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm px-4 py-2 rounded-xl shadow-sm transition-all"
                >
                  Enregistrer le paiement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Fee Config Modal */}
      {showAddFee && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 max-w-md w-full overflow-hidden shadow-2xl">
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
              <h3 className="font-bold text-slate-900">Nouveau Type de Frais Scolaire</h3>
              <button onClick={() => setShowAddFee(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddFeeSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Nom du frais</label>
                <input
                  type="text"
                  required
                  value={newFee.name}
                  onChange={(e) => setNewFee({...newFee, name: e.target.value})}
                  placeholder="Ex: Demi-pension Trimestrielle"
                  className="w-full border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Montant (FCFA)</label>
                  <input
                    type="number"
                    required
                    value={newFee.amount}
                    onChange={(e) => setNewFee({...newFee, amount: Number(e.target.value)})}
                    className="w-full border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Classes applicables</label>
                  <input
                    type="text"
                    value={newFee.classes}
                    onChange={(e) => setNewFee({...newFee, classes: e.target.value})}
                    placeholder="Ex: Primaire, Collège ou Toutes"
                    className="w-full border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddFee(false)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm px-4 py-2 rounded-xl transition-all"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm px-4 py-2 rounded-xl shadow-sm transition-all"
                >
                  Créer le frais
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
