/**
 * ClassiNote Admin - Dynamic Data Store
 * Contains definitions and initial data for Sainte-Marie Academy.
 */

export interface Student {
  id: string;
  matricule: string;
  firstName: string;
  lastName: string;
  photo: string;
  className: string;
  status: 'Présent' | 'Absent' | 'Retard';
  parentContact: string;
  email: string;
  phone: string;
  address: string;
}

export interface ClassSection {
  id: string;
  name: string;
  mainTeacher: string;
  section: 'Maternelle' | 'Primaire' | 'Collège' | 'Lycée';
  studentCount: number;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  coef: number;
  department: string;
}

export interface Teacher {
  id: string;
  name: string;
  subjectId: string;
  email: string;
  phone: string;
}

export interface TeacherAssignment {
  id: string;
  teacherId: string;
  teacherName: string;
  subjectName: string;
  className: string;
}

export interface Evaluation {
  id: string;
  className: string;
  subjectName: string;
  type: 'Devoir' | 'Composition' | 'Interrogation';
  period: 'Trimestre 1' | 'Trimestre 2' | 'Trimestre 3';
  date: string;
  scale: number;
  status: 'À saisir' | 'En cours' | 'Terminé';
  average?: number;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  studentName: string;
  className: string;
  status: 'Absent' | 'Retard';
  timeSlot: string;
  motif: string;
  date: string;
}

export interface Payment {
  id: string;
  studentId: string;
  studentName: string;
  className: string;
  amount: number;
  date: string;
  status: 'Succès' | 'En attente' | 'Échoué';
  feeType: string;
}

export interface SchoolFee {
  id: string;
  name: string;
  amount: number;
  classes: string;
}

export interface StudentGrade {
  evaluationId: string;
  studentId: string;
  grade: number; // grade / evaluation scale
}

// Initial realistic dynamic Unsplash portrait images (to avoid boring placeholders)
export const initialStudents: Student[] = [
  {
    id: 's1',
    matricule: 'MAT-2026-001',
    firstName: 'Thomas',
    lastName: 'Morel',
    photo: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=200',
    className: '6ème A',
    status: 'Présent',
    parentContact: 'Mme Morel (06 12 34 56 78)',
    email: 'thomas.morel@edu.fr',
    phone: '06 12 34 56 78',
    address: '12 Rue des Alouettes, 75020 Paris'
  },
  {
    id: 's2',
    matricule: 'MAT-2026-002',
    firstName: 'Chloé',
    lastName: 'Petit',
    photo: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200',
    className: '5ème B',
    status: 'Retard',
    parentContact: 'M. Petit (06 23 45 67 89)',
    email: 'chloe.petit@edu.fr',
    phone: '06 23 45 67 89',
    address: '45 Avenue Foch, 75016 Paris'
  },
  {
    id: 's3',
    matricule: 'MAT-2026-003',
    firstName: 'Antoine',
    lastName: 'Dubois',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200',
    className: 'CM2 Bleu',
    status: 'Absent',
    parentContact: 'Mme Dubois (06 34 56 78 90)',
    email: 'antoine.dubois@edu.fr',
    phone: '06 34 56 78 90',
    address: '8 Place de la Bastille, 75011 Paris'
  },
  {
    id: 's4',
    matricule: 'MAT-2026-004',
    firstName: 'Emma',
    lastName: 'Fournier',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    className: '6ème A',
    status: 'Présent',
    parentContact: 'Mme Fournier (06 45 67 89 01)',
    email: 'emma.fournier@edu.fr',
    phone: '06 45 67 89 01',
    address: '104 Boulevard Saint-Germain, 75005 Paris'
  },
  {
    id: 's5',
    matricule: 'MAT-2026-005',
    firstName: 'Lucas',
    lastName: 'Rousseau',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    className: '3ème A',
    status: 'Présent',
    parentContact: 'M. Rousseau (06 56 78 90 12)',
    email: 'lucas.rousseau@edu.fr',
    phone: '06 56 78 90 12',
    address: '15 Rue de Rennes, 75006 Paris'
  },
  {
    id: 's6',
    matricule: 'MAT-2026-006',
    firstName: 'Manon',
    lastName: 'Bernard',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    className: '5ème B',
    status: 'Présent',
    parentContact: 'Mme Bernard (06 67 89 01 23)',
    email: 'manon.bernard@edu.fr',
    phone: '06 67 89 01 23',
    address: '32 Rue de Crimée, 75019 Paris'
  },
  {
    id: 's7',
    matricule: 'MAT-2026-007',
    firstName: 'Arthur',
    lastName: 'Michel',
    photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200',
    className: 'Terminale S',
    status: 'Présent',
    parentContact: 'M. Michel (06 78 90 12 34)',
    email: 'arthur.michel@edu.fr',
    phone: '06 78 90 12 34',
    address: '77 Avenue Ledru-Rollin, 75012 Paris'
  },
  {
    id: 's8',
    matricule: 'MAT-2026-008',
    firstName: 'Léa',
    lastName: 'Garcia',
    photo: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=200',
    className: 'Terminale S',
    status: 'Présent',
    parentContact: 'Mme Garcia (06 89 01 23 45)',
    email: 'lea.garcia@edu.fr',
    phone: '06 89 01 23 45',
    address: '3 Boulevard Voltaire, 75011 Paris'
  },
  {
    id: 's9',
    matricule: 'MAT-2026-009',
    firstName: 'Sarah',
    lastName: 'Lefevre',
    photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200',
    className: 'Grande Section',
    status: 'Présent',
    parentContact: 'M. Lefevre (06 90 12 34 56)',
    email: 'sarah.lefevre@edu.fr',
    phone: '06 90 12 34 56',
    address: '14 Rue de la Pompe, 75116 Paris'
  },
  {
    id: 's10',
    matricule: 'MAT-2026-010',
    firstName: 'Hugo',
    lastName: 'Leroy',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    className: 'CM2 Bleu',
    status: 'Présent',
    parentContact: 'Mme Leroy (06 01 23 45 67)',
    email: 'hugo.leroy@edu.fr',
    phone: '06 01 23 45 67',
    address: '90 Rue des Pyrénées, 75020 Paris'
  },
  {
    id: 's11',
    matricule: 'MAT-2026-011',
    firstName: 'Camille',
    lastName: 'Guerin',
    photo: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=200',
    className: '3ème A',
    status: 'Absent',
    parentContact: 'M. Guerin (06 12 56 90 34)',
    email: 'camille.guerin@edu.fr',
    phone: '06 12 56 90 34',
    address: '56 Rue de Belleville, 75020 Paris'
  },
  {
    id: 's12',
    matricule: 'MAT-2026-012',
    firstName: 'Nathan',
    lastName: 'Laine',
    photo: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=200',
    className: '6ème A',
    status: 'Présent',
    parentContact: 'Mme Laine (06 98 76 54 32)',
    email: 'nathan.laine@edu.fr',
    phone: '06 98 76 54 32',
    address: '19 Rue Saint-Antoine, 75004 Paris'
  }
];

export const initialClasses: ClassSection[] = [
  { id: 'c1', name: '6ème A', mainTeacher: 'Marie Dubois', section: 'Collège', studentCount: 28 },
  { id: 'c2', name: '5ème B', mainTeacher: 'Thomas Bernard', section: 'Collège', studentCount: 24 },
  { id: 'c3', name: 'CM2 Bleu', mainTeacher: 'Sophie Martin', section: 'Primaire', studentCount: 30 },
  { id: 'c4', name: '3ème A', mainTeacher: 'Robert Lefebvre', section: 'Collège', studentCount: 26 },
  { id: 'c5', name: 'Terminale S', mainTeacher: 'Jean Rochefort', section: 'Lycée', studentCount: 22 },
  { id: 'c6', name: 'Grande Section', mainTeacher: 'Julie Laurent', section: 'Maternelle', studentCount: 18 }
];

export const initialSubjects: Subject[] = [
  { id: 'sub1', name: 'Mathématiques', code: 'MATH', coef: 4, department: 'Sciences' },
  { id: 'sub2', name: 'Français', code: 'FRAN', coef: 4, department: 'Lettres' },
  { id: 'sub3', name: 'Anglais', code: 'ANG', coef: 3, department: 'Langues' },
  { id: 'sub4', name: 'Histoire-Géographie', code: 'HG', coef: 2, department: 'Sciences Humaines' },
  { id: 'sub5', name: 'Physique-Chimie', code: 'PHYS', coef: 3, department: 'Sciences' },
  { id: 'sub6', name: 'Sciences de la Vie et de la Terre', code: 'SVT', coef: 2, department: 'Sciences' }
];

export const initialTeachers: Teacher[] = [
  { id: 't1', name: 'Marie Dubois', subjectId: 'sub1', email: 'm.dubois@academy.fr', phone: '06 11 22 33 44' },
  { id: 't2', name: 'Thomas Bernard', subjectId: 'sub2', email: 't.bernard@academy.fr', phone: '06 22 33 44 55' },
  { id: 't3', name: 'Sophie Martin', subjectId: 'sub1', email: 's.martin@academy.fr', phone: '06 33 44 55 66' },
  { id: 't4', name: 'Robert Lefebvre', subjectId: 'sub5', email: 'r.lefebvre@academy.fr', phone: '06 44 55 66 77' },
  { id: 't5', name: 'Jean Rochefort', subjectId: 'sub4', email: 'j.rochefort@academy.fr', phone: '06 55 66 77 88' },
  { id: 't6', name: 'Julie Laurent', subjectId: 'sub2', email: 'j.laurent@academy.fr', phone: '06 66 77 88 99' },
  { id: 't7', name: 'Lucas Petit', subjectId: 'sub3', email: 'l.petit@academy.fr', phone: '06 77 88 99 00' },
  { id: 't8', name: 'Amandine Roux', subjectId: 'sub6', email: 'a.roux@academy.fr', phone: '06 88 99 00 11' }
];

export const initialAssignments: TeacherAssignment[] = [
  { id: 'a1', teacherId: 't1', teacherName: 'Marie Dubois', subjectName: 'Mathématiques', className: '6ème A' },
  { id: 'a2', teacherId: 't2', teacherName: 'Thomas Bernard', subjectName: 'Français', className: '5ème B' },
  { id: 'a3', teacherId: 't7', teacherName: 'Lucas Petit', subjectName: 'Anglais', className: '6ème A' },
  { id: 'a4', teacherId: 't7', teacherName: 'Lucas Petit', subjectName: 'Anglais', className: '5ème B' },
  { id: 'a5', teacherId: 't5', teacherName: 'Jean Rochefort', subjectName: 'Histoire-Géographie', className: '3ème A' },
  { id: 'a6', teacherId: 't4', teacherName: 'Robert Lefebvre', subjectName: 'Physique-Chimie', className: '3ème A' },
  { id: 'a7', teacherId: 't8', teacherName: 'Amandine Roux', subjectName: 'Sciences de la Vie et de la Terre', className: '6ème A' }
];

export const initialEvaluations: Evaluation[] = [
  { id: 'e1', className: '6ème A', subjectName: 'Mathématiques', type: 'Devoir', period: 'Trimestre 1', date: '2026-10-12', scale: 20, status: 'Terminé', average: 14.5 },
  { id: 'e2', className: '5ème B', subjectName: 'Français', type: 'Composition', period: 'Trimestre 1', date: '2026-10-15', scale: 20, status: 'À saisir' },
  { id: 'e3', className: '6ème A', subjectName: 'Anglais', type: 'Interrogation', period: 'Trimestre 1', date: '2026-10-18', scale: 20, status: 'En cours', average: 12.8 },
  { id: 'e4', className: '3ème A', subjectName: 'Histoire-Géographie', type: 'Devoir', period: 'Trimestre 1', date: '2026-10-20', scale: 20, status: 'Terminé', average: 15.2 },
  { id: 'e5', className: '3ème A', subjectName: 'Physique-Chimie', type: 'Composition', period: 'Trimestre 1', date: '2026-10-22', scale: 20, status: 'À saisir' }
];

export const initialAttendance: AttendanceRecord[] = [
  { id: 'att1', studentId: 's1', studentName: 'Thomas Morel', className: '6ème A', status: 'Retard', timeSlot: '08:00 - 09:00', motif: 'Retard de bus de 10 minutes', date: '2026-10-24' },
  { id: 'att2', studentId: 's3', studentName: 'Antoine Dubois', className: 'CM2 Bleu', status: 'Absent', timeSlot: 'Toute la journée', motif: 'Rendez-vous dentiste (justifié)', date: '2026-10-24' },
  { id: 'att3', studentId: 's11', studentName: 'Camille Guerin', className: '3ème A', status: 'Absent', timeSlot: '14:00 - 17:00', motif: 'Grippe (justificatif médical attendu)', date: '2026-10-23' }
];

export const initialPayments: Payment[] = [
  { id: 'p1', studentId: 's1', studentName: 'Thomas Morel', className: '6ème A', amount: 350000, date: '2026-09-01', status: 'Succès', feeType: 'Scolarité Annuelle' },
  { id: 'p2', studentId: 's6', studentName: 'Manon Bernard', className: '5ème B', amount: 350000, date: '2026-09-02', status: 'Succès', feeType: 'Scolarité Annuelle' },
  { id: 'p3', studentId: 's4', studentName: 'Emma Fournier', className: '6ème A', amount: 350000, date: '2026-09-10', status: 'Succès', feeType: 'Scolarité Annuelle' },
  { id: 'p4', studentId: 's2', studentName: 'Chloé Petit', className: '5ème B', amount: 25000, date: '2026-09-12', status: 'Succès', feeType: 'Transport Mensuel' },
  { id: 'p5', studentId: 's3', studentName: 'Antoine Dubois', className: 'CM2 Bleu', amount: 350000, date: '2026-09-15', status: 'Succès', feeType: 'Scolarité Annuelle' },
  { id: 'p6', studentId: 's7', studentName: 'Arthur Michel', className: 'Terminale S', amount: 350000, date: '2026-09-18', status: 'Succès', feeType: 'Scolarité Annuelle' },
  { id: 'p7', studentId: 's8', studentName: 'Léa Garcia', className: 'Terminale S', amount: 35000, date: '2026-09-20', status: 'Succès', feeType: 'Frais Informatique' }
];

export const initialFees: SchoolFee[] = [
  { id: 'f1', name: 'Scolarité Annuelle', amount: 350000, classes: 'Toutes les classes' },
  { id: 'f2', name: 'Frais Informatique', amount: 35000, classes: 'Primaire, Collège, Lycée' },
  { id: 'f3', name: 'Transport Mensuel', amount: 25000, classes: 'Optionnel (Toutes classes)' }
];

// Seed some grades for Terminé evaluations
export const initialGrades: StudentGrade[] = [
  // Evaluation 1 (e1) - Mathématiques in 6ème A (Students: s1, s4, s12)
  { evaluationId: 'e1', studentId: 's1', grade: 15 },
  { evaluationId: 'e1', studentId: 's4', grade: 17.5 },
  { evaluationId: 'e1', studentId: 's12', grade: 11 },

  // Evaluation 4 (e4) - Histoire-Géo in 3ème A (Students: s5, s11)
  { evaluationId: 'e4', studentId: 's5', grade: 16 },
  { evaluationId: 'e4', studentId: 's11', grade: 14.4 }
];
