import React, { useState, useEffect, useRef } from 'react';
import { 
  LayoutDashboard, Users, BookOpen, Calendar as CalendarIcon, 
  DollarSign, Settings, LogOut, Sun, Moon, Bell, 
  Edit, Trash2, Download, Plus, X, UploadCloud,
  CheckSquare, Clock, FileText, Printer, PartyPopper, Shield, FileImage
} from 'lucide-react';

type ToastProps = {
  message: string;
  onClose: () => void;
};

type ButtonProps = {
  children?: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  className?: string;
  icon?: React.ComponentType<{ size?: number | string }>;
  type?: 'button' | 'submit' | 'reset';
};

type Student = {
  id: number;
  name: string;
  course: string[];
  phone: string;
  joinDate: string;
  status: string;
  address: string;
  dob: string;
  education: string;
  duration: string;
  courseFee: number;
  paidAmount?: number;
  dueAmount?: number;
};

type Transaction = {
  id: number;
  studentId: number;
  studentName: string;
  course: string;
  month: string;
  amount: number;
  date: string;
  method: string;
};

type EventItem = {
  id: number;
  title: string;
  date: string;
  type: string;
  desc: string;
};

// --- টোস্ট নোটিফিকেশন কম্পোনেন্ট ---
const Toast: React.FC<ToastProps> = ({ message, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed top-6 right-6 z-[9999] flex items-center gap-3 p-4 bg-indigo-600 text-white rounded-2xl shadow-2xl animate-in fade-in slide-in-from-top-4 border border-indigo-400">
      <PartyPopper size={24} />
      <p className="font-bold text-sm sm:text-base">{message}</p>
      <button onClick={onClose} className="hover:bg-black/10 p-1 rounded-full ml-2"><X size={16} /></button>
    </div>
  );
};

// --- ডেমো ডাটা ---
const initialStudents = [
  { id: 1, name: 'রহিম উদ্দিন', course: ['1. Graphic Design'], phone: '01711-000001', joinDate: '2023-08-15', status: 'Active', address: 'বনশ্রী, ঢাকা', dob: '2000-01-01', education: 'HSC', duration: '6 Months', courseFee: 12000 },
  { id: 2, name: 'করিম হাসান', course: ['2. Office Application', '5. Freelancing'], phone: '01822-000002', joinDate: '2023-09-01', status: 'Active', address: 'চাষাঢ়া, নারায়ণগঞ্জ', dob: '2001-05-12', education: 'SSC', duration: '3 Months', courseFee: 10000 },
];

const initialTransactions = [
  { id: 101, studentId: 1, studentName: 'রহিম উদ্দিন', course: '1. Graphic Design', month: 'October 2023', amount: 5000, date: '2023-10-05', method: 'bKash' },
  { id: 102, studentId: 2, studentName: 'করিম হাসান', course: '2. Office Application, 5. Freelancing', month: 'October 2023', amount: 4000, date: '2023-10-12', method: 'Cash' },
];

const initialEvents = [
  { id: 1, title: 'গ্রাফিক ডিজাইন কনটেস্ট', date: '2026-06-18', type: 'Event', desc: 'শিক্ষার্থীদের ডিজাইন প্রতিযোগিতা' },
];

const coursesList = [
  "1. Graphic Design", "2. Office Application", "3. Music & Vocal Mix & Mastering",
  "4. Autocad 2D", "5. Freelancing", "6. Professional Video Editing", "7. Digital Content Creation"
];

const monthsList = [
  "January", "February", "March", "April", "May", "June", 
  "July", "August", "September", "October", "November", "December"
];

// --- বাটন কম্পোনেন্ট ---
const Button: React.FC<ButtonProps> = ({ children, onClick, variant = 'primary', className = '', icon: Icon, type = 'button' }: ButtonProps) => {
  const baseStyle = "flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold transition-all duration-200 text-sm";
  const variants = {
    primary: "bg-[#5D3FD3] hover:bg-[#4b32aa] text-white shadow-md hover:shadow-lg active:scale-95",
    secondary: "bg-indigo-100 dark:bg-indigo-900/40 hover:bg-indigo-200 dark:hover:bg-indigo-800 text-indigo-800 dark:text-indigo-200 active:scale-95",
    danger: "bg-red-500 hover:bg-red-600 text-white shadow-md hover:shadow-lg active:scale-95",
    ghost: "hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300"
  };
  return (
    <button type={type} onClick={onClick} className={`${baseStyle} ${variants[variant]} ${className}`}>
      {Icon && <Icon size={18} />}
      {children}
    </button>
  );
};

// --- চার্ট কম্পোনেন্ট ---
const PerformanceChart: React.FC<{ isDark: boolean }> = ({ isDark }) => (
  <div className="w-full h-48 sm:h-64 mt-4 relative">
    <svg viewBox="0 0 400 150" className="w-full h-full overflow-visible">
      {[0, 30, 60, 90, 120].map(y => (
        <line key={y} x1="0" y1={y} x2="400" y2={y} stroke={isDark ? "#374151" : "#e5e7eb"} strokeWidth="1" strokeDasharray="4" />
      ))}
      <path d="M 0 120 C 40 100, 80 130, 120 80 C 160 30, 200 110, 240 70 C 280 40, 320 60, 360 20 C 380 10, 400 30, 400 30" fill="none" stroke="#5D3FD3" strokeWidth="3.5" className="drop-shadow-md" />
      <path d="M 0 140 C 50 120, 100 135, 150 95 C 200 55, 250 110, 300 70 C 350 30, 380 80, 400 50" fill="none" stroke="#10B981" strokeWidth="2.5" />
    </svg>
  </div>
);

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('ড্যাশবোর্ড');
  
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
  const [events, setEvents] = useState<EventItem[]>(initialEvents);

  // --- অ্যাডমিন সেটিংস ---
  const [adminUser, setAdminUser] = useState("Khan@1994");
  const [adminPass, setAdminPass] = useState("Khan@1994");
  const [loginUser, setLoginUser] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [loginError, setLoginError] = useState("");
  const [settingsUser, setSettingsUser] = useState("Khan@1994");
  const [settingsNewPass, setSettingsNewPass] = useState("");
  const [settingsConfirmPass, setSettingsConfirmPass] = useState("");

  // --- নোটিফিকেশন ---
  const [notifications, setNotifications] = useState<{ id: number; text: string; time: string; read: boolean; }[]>([{ id: 1, text: "সিস্টেম চালু হয়েছে: KHAN IT (V26)", time: "এখনই", read: false }]);
  const [showNotificationDropdown, setShowNotificationDropdown] = useState(false);

  // --- মোডাল স্টেট ---
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [selectedCourses, setSelectedCourses] = useState<string[]>([]);
  const [studentToDelete, setStudentToDelete] = useState<Student | null>(null);
  const [isFeeModalOpen, setIsFeeModalOpen] = useState(false);
  const [transactionToDelete, setTransactionToDelete] = useState<Transaction | null>(null);
  const [activeReceipt, setActiveReceipt] = useState<Transaction | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [isEventModalOpen, setIsEventModalOpen] = useState(false);

  const [selectedStudentId, setSelectedStudentId] = useState<string>("");
  const [selectedFeeCourse, setSelectedFeeCourse] = useState<string>("");
  
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (selectedStudentId) {
      const student = students.find(s => s.id === Number(selectedStudentId));
      if (student) setSelectedFeeCourse(Array.isArray(student.course) ? student.course.join(', ') : student.course);
    } else {
      setSelectedFeeCourse("");
    }
  }, [selectedStudentId, students]);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [darkMode]);

  const handlePrint = () => window.print();

  const handleLoginSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loginUser === adminUser && loginPass === adminPass) {
      setIsLoggedIn(true);
      setLoginError("");
      addNotification(`${adminUser} লগইন করেছেন V26 প্যানেলে`);
    } else {
      setLoginError("ভুল ইউজারনেম বা পাসওয়ার্ড!");
    }
  };

  const handleLogout = () => { setIsLoggedIn(false); setLoginUser(""); setLoginPass(""); };

  const addNotification = (text: string) => setNotifications(prev => [{ id: Date.now(), text, time: "এইমাত্র", read: false }, ...prev]);

  // --- ফিন্যান্স ও স্ট্যাটস ক্যালকুলেশন ---
  const studentsWithFinancials = students.map(student => {
    const paid = transactions.filter(t => t.studentId === student.id).reduce((sum, t) => sum + t.amount, 0);
    const due = (student.courseFee || 0) - paid;
    return { ...student, paidAmount: paid, dueAmount: due };
  });

  const totalRevenue = transactions.reduce((sum, tx) => sum + tx.amount, 0);
  const totalDueAll = studentsWithFinancials.reduce((sum, s) => sum + s.dueAmount, 0);
  const allActiveCourses = students.filter(s => s.status === 'Active').flatMap(s => s.course);
  const activeCoursesCount = new Set(allActiveCourses).size;
  const unreadNotifCount = notifications.filter(n => !n.read).length;

  // --- CSV Export & Import ---
  const handleExportCSV = () => {
    const headers = ["ID", "Name", "Courses", "Phone", "Join Date", "Status", "Course Fee", "Address", "DOB", "Education", "Duration"];
    const csvRows = [headers.join(',')];
    
    students.forEach(s => {
      const coursesStr = Array.isArray(s.course) ? s.course.join(';') : s.course;
      const row = [s.id, s.name, coursesStr, s.phone, s.joinDate, s.status, s.courseFee, s.address, s.dob, s.education, s.duration];
      csvRows.push(row.map(v => `"${String(v).replace(/"/g, '""')}"`).join(','));
    });
    
    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "KhanIT_Students_V26.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setToast("CSV ফাইল সফলভাবে ডাউনলোড হয়েছে! 📥");
  };

  const handleImportCSV = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (evt: ProgressEvent<FileReader>) => {
      const text = evt.target?.result;
      if (typeof text !== 'string') return;
      
      const parseCSVRow = (str: string) => {
        let arr: string[] = [], quote = false, col = '';
        for (let i = 0; i < str.length; i++) {
          let cc = str[i], nc = str[i+1];
          if (cc === '"' && quote && nc === '"') { col += cc; i++; continue; }
          if (cc === '"') { quote = !quote; continue; }
          if (cc === ',' && !quote) { arr.push(col); col = ''; continue; }
          col += cc;
        }
        arr.push(col);
        return arr;
      };

      const rows = text.split('\n').filter(r => r.trim() !== '');
      if (rows.length <= 1) {
        setToast("ফাইলে কোনো ডাটা পাওয়া যায়নি!"); return;
      }

      const importedStudents = rows.slice(1).map(rowStr => {
        const row = parseCSVRow(rowStr);
        return {
          id: Number(row[0]) || Date.now() + Math.random(),
          name: row[1] || 'Unknown',
          course: row[2] ? row[2].split(';') : [],
          phone: row[3] || '',
          joinDate: row[4] || new Date().toISOString().split('T')[0],
          status: row[5] || 'Active',
          courseFee: Number(row[6]) || 0,
          address: row[7] || '',
          dob: row[8] || '',
          education: row[9] || '',
          duration: row[10] || ''
        };
      });

      setStudents(importedStudents);
      setToast("CSV ফাইল সফলভাবে আপলোড এবং ডাটা আপডেট হয়েছে! 🚀");
      addNotification("CSV ফাইল দিয়ে স্টুডেন্ট ডাটাবেস আপডেট করা হয়েছে");
    };
    reader.readAsText(file);
    if(fileInputRef.current) fileInputRef.current.value = ''; 
  };

  // --- হিসাব নিকাশ স্টেটমেন্ট এক্সেল (Excel/CSV) ডাউনলোড ---
  const handleExportFinanceCSV = () => {
    const headers = ["Invoice ID", "Student Name", "Course", "Month/Details", "Payment Method", "Date Paid", "Amount Paid (BDT)"];
    const csvRows = [headers.join(',')];

    transactions.forEach(t => {
      const row = [t.id, t.studentName, t.course, t.month, t.method, t.date, t.amount];
      csvRows.push(row.map(v => `"${String(v).replace(/"/g, '""')}"`).join(','));
    });

    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "KhanIT_Finance_Ledger.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setToast("হিসাব-নিকাশ এক্সেল স্টেটমেন্ট ডাউনলোড হয়েছে! 📊📥");
    addNotification("ফিন্যান্সিয়াল এক্সেল লেজার ডাউনলোড করা হয়েছে");
  };

  // --- স্টুডেন্ট ভর্তি ও এডিট ---
  const openStudentModal = (student: Student | null = null) => {
    setEditingStudent(student);
    setSelectedCourses(student ? (Array.isArray(student.course) ? student.course : [student.course]) : []);
    setIsModalOpen(true);
  };

  const toggleCourseSelection = (course: string) => {
    if (selectedCourses.includes(course)) setSelectedCourses(selectedCourses.filter(c => c !== course));
    else setSelectedCourses([...selectedCourses, course]);
  };

  const saveStudent = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const courseFeeVal = Number(formData.get('courseFee')) || 0;
    const initialPaid = Number(formData.get('initialPayment')) || 0;

    if (selectedCourses.length === 0) return setToast("অনুগ্রহ করে অন্তত একটি কোর্স সিলেক্ট করুন!");

    const newStudent: Student = {
      id: editingStudent ? editingStudent.id : Date.now(),
      name: formData.get('name')?.toString() || 'Unknown',
      course: selectedCourses,
      phone: formData.get('phone')?.toString() || '',
      joinDate: formData.get('joinDate')?.toString() || new Date().toISOString().split('T')[0],
      status: formData.get('status')?.toString() || 'Active',
      address: formData.get('address')?.toString() || '',
      dob: formData.get('dob')?.toString() || '',
      education: formData.get('education')?.toString() || '',
      duration: formData.get('duration')?.toString() || '',
      courseFee: courseFeeVal,
    };

    if (editingStudent) {
      setStudents(students.map(s => s.id === editingStudent.id ? newStudent : s));
      setToast(`সফলভাবে ${newStudent.name} এর তথ্য আপডেট হয়েছে!`);
    } else {
      setStudents([...students, newStudent]);
      setToast(`অভিনন্দন! 🎉 ${newStudent.name} সফলভাবে ভর্তি হয়েছে!`);
      if (initialPaid > 0) {
        setTransactions([...transactions, {
          id: Date.now() + 1, studentId: newStudent.id, studentName: newStudent.name, course: selectedCourses.join(', '),
          month: 'Admission Fee', amount: initialPaid, date: new Date().toISOString().split('T')[0], method: 'Cash'
        }]);
      }
    }
    setIsModalOpen(false);
  };

  // --- ফিন্যান্স ---
  const handleCollectFee = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const studentId = Number(formData.get('studentId'));
    const student = students.find(s => s.id === studentId);
    const customStudentName = formData.get('customStudentName')?.toString() || '';
    const feeMonth = formData.get('feeMonth')?.toString() || '';
    const feeYear = formData.get('feeYear')?.toString() || '';
    const payDate = formData.get('payDate')?.toString() || new Date().toISOString().split('T')[0];
    const amount = Number(formData.get('amount')) || 0;
    const method = formData.get('method')?.toString() || 'Cash';
    const course = formData.get('course')?.toString() || selectedFeeCourse || 'Unknown Course';
    const studentName = student ? student.name : (customStudentName || 'Unknown Student');
    const month = feeMonth && feeYear ? `${feeMonth} ${feeYear}` : 'Admission Fee';

    if (amount <= 0) {
      setToast('সঠিক পরিমাণ লিখুন!');
      return;
    }

    const newTransaction: Transaction = {
      id: Date.now(),
      studentId: studentId || 0,
      studentName,
      course,
      month,
      amount,
      date: payDate,
      method,
    };

    setTransactions([newTransaction, ...transactions]);
    setIsFeeModalOpen(false);
    setSelectedStudentId("");
    setSelectedFeeCourse("");
    setToast(`অভিনন্দন! 🎉 ${newTransaction.studentName} থেকে ৳${newTransaction.amount.toLocaleString()} গ্রহণ করা হয়েছে।`);
  };

  // --- শিক্ষার্থীর রেকর্ড মুছে ফেলা ---
  const handleConfirmDelete = () => {
    if (studentToDelete) {
      setStudents(students.filter(s => s.id !== studentToDelete.id));
      addNotification(`শিক্ষার্থীর রেকর্ড মুছে ফেলা হয়েছে: ${studentToDelete.name}`);
      setStudentToDelete(null);
    }
  };

  // --- পেমেন্ট রেকর্ড মুছে ফেলা ---
  const handleConfirmTxDelete = () => {
    if (transactionToDelete) {
      setTransactions(transactions.filter(t => t.id !== transactionToDelete.id));
      addNotification(`পেমেন্ট রসিদ #${transactionToDelete.id} মুছে ফেলা হয়েছে`);
      setTransactionToDelete(null);
    }
  };

  // --- অ্যাডমিন সেটিংস আপডেট করার ফাংশন ---
  const handleUpdateSettings = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (settingsNewPass && settingsNewPass !== settingsConfirmPass) {
      setToast("ত্রুটি: পাসওয়ার্ড মেলেনি!");
      return;
    }
    setAdminUser(settingsUser);
    if (settingsNewPass) setAdminPass(settingsNewPass);
    setToast("অ্যাডমিন সেটিংস সফলভাবে আপডেট হয়েছে! 🔒");
    addNotification("অ্যাডমিন ইউজারনেম/পাসওয়ার্ড পরিবর্তন করা হয়েছে");
    setSettingsNewPass("");
    setSettingsConfirmPass("");
  };

  // --- ইভেন্ট অ্যাড ---
  const handleCreateEventSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newEvent: EventItem = {
      id: Date.now(),
      title: formData.get('evtTitle')?.toString() || 'Untitled Event',
      date: formData.get('evtDate')?.toString() || new Date().toISOString().split('T')[0],
      type: formData.get('evtType')?.toString() || 'Event',
      desc: formData.get('evtDesc')?.toString() || ''
    };
    setEvents([...events, newEvent]);
    setIsEventModalOpen(false);
    setToast(`ইভেন্ট সফলভাবে তৈরি হয়েছে: ${newEvent.title} 🎉`);
    addNotification(`নতুন ইভেন্ট: ${newEvent.title}`);
  };

  // --- Native Canvas JPG Download System ---
const handleSimulateJpegDownload = (receipt: Transaction) => {
    const canvas = document.createElement('canvas');
    canvas.width = 750; canvas.height = 650;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Header
    ctx.fillStyle = '#5D3FD3'; ctx.font = 'bold 28px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('KHAN IT & COMPUTER TRAINING CENTER', 375, 60);
    ctx.fillStyle = '#64748b'; ctx.font = 'bold 13px sans-serif';
    ctx.fillText('পল্লি বিদ্যুৎ এর মোর, শাহী মসজিদ , বন্দর, নারায়ণগঞ্জ', 375, 85);
    ctx.fillText('CALL- 01624382416 , 01798853079', 375, 110);
    
    ctx.fillStyle = '#0f172a'; ctx.font = 'bold 16px sans-serif';
    ctx.fillText('CASH MEMO / STATEMENT RECEIPT', 375, 140);
    
    ctx.beginPath(); ctx.moveTo(50, 160); ctx.lineTo(700, 160);
    ctx.strokeStyle = '#cbd5e1'; ctx.stroke();
    
    // Details
    ctx.fillStyle = '#0f172a'; ctx.font = '16px sans-serif'; ctx.textAlign = 'left';
    ctx.fillText(`Transaction ID: #TX-${receipt.id}`, 50, 200);
    ctx.fillText(`Date: ${receipt.date}`, 50, 235);
    ctx.fillText(`Student Name: ${receipt.studentName}`, 50, 280);
    ctx.fillText(`Course Enrolled: ${receipt.course}`, 50, 315);
    ctx.fillText(`Billing Month: ${receipt.month}`, 50, 350);
    ctx.fillText(`Payment Method: ${receipt.method}`, 50, 385);
    
    // Amount Box
    ctx.fillStyle = '#f0fdf4'; ctx.fillRect(50, 420, 650, 80);
    ctx.strokeStyle = '#22c55e'; ctx.strokeRect(50, 420, 650, 80);
    ctx.fillStyle = '#065f46'; ctx.font = 'bold 22px sans-serif';
    ctx.fillText(`Paid Amount: BDT ${receipt.amount.toLocaleString()}`, 70, 468);
    
    // Footer
    ctx.fillStyle = '#475569'; ctx.font = 'italic 15px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('Authorized Signature: KHAN IT MANAGEMENT', 375, 590);
    
    const link = document.createElement('a');
    link.download = `PaySlip_TX${receipt.id}.jpg`;
    link.href = canvas.toDataURL('image/jpeg', 1.0);
    link.click();
    setToast("মানি রিসিট (JPG) ডাউনলোড সম্পন্ন হয়েছে! 🖼️");
  };

  if (!isLoggedIn) {
    return (
      <div className={`w-full min-h-screen flex flex-col justify-center items-center p-4 transition-colors duration-300 ${darkMode ? 'bg-[#0f0e1d] text-white' : 'bg-slate-100 text-slate-900'}`}>
        <div className="absolute top-4 right-4 z-[9999]">
          <button onClick={() => setDarkMode(!darkMode)} className="p-3 rounded-xl bg-gray-200 dark:bg-gray-800 text-indigo-600 dark:text-yellow-400 hover:scale-105 shadow-md">
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
        
        <div className={`w-full max-w-md p-8 rounded-3xl shadow-2xl transition-all border ${darkMode ? 'bg-[#181630] border-indigo-900/50' : 'bg-white border-slate-200'}`}>
          <div className="text-center mb-8 relative">
            <span className="absolute -top-4 -right-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg animate-bounce">V26</span>
            <div className="bg-[#5D3FD3] text-white w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-[#5D3FD3]/40">
              <BookOpen size={32} />
            </div>
            <h1 className="text-2xl font-black mb-2 tracking-tight">KHAN IT & COMPUTER</h1>
            <p className="text-xs text-indigo-500 font-bold uppercase tracking-widest">Training Center</p>
          </div>
          
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div><input type="text" value={loginUser} onChange={(e) => setLoginUser(e.target.value)} placeholder="ইউজারনেম" className={`w-full p-3.5 rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#5D3FD3] ${darkMode ? 'bg-[#1e1b40] border-indigo-950/60 text-white' : 'bg-slate-50'}`} required /></div>
            <div><input type="password" value={loginPass} onChange={(e) => setLoginPass(e.target.value)} placeholder="পাসওয়ার্ড" className={`w-full p-3.5 rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#5D3FD3] ${darkMode ? 'bg-[#1e1b40] border-indigo-950/60 text-white' : 'bg-slate-50'}`} required /></div>
            {loginError && <p className="text-xs text-red-500 font-bold bg-red-500/10 p-3 rounded-xl">{loginError}</p>}
            <Button className="w-full mt-4 py-3.5 font-bold" type="submit">লগইন করুন</Button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className={`w-full h-screen flex overflow-hidden font-sans transition-colors duration-300 ${darkMode ? 'bg-[#0f0e1d] text-gray-100' : 'bg-slate-50 text-slate-800'}`}>
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}

      {/* --- সাইডবার --- */}
      <aside className={`no-print w-64 flex-shrink-0 flex flex-col transition-all duration-300 z-50 ${darkMode ? 'bg-[#121025] border-r border-indigo-950/50' : 'bg-[#5D3FD3] text-white shadow-xl'}`}>
        <div className="h-20 flex items-center px-6 gap-3 pt-4 relative">
          <div className="bg-white/20 p-2.5 rounded-xl backdrop-blur-sm"><BookOpen className="text-white" size={24} /></div>
          <div>
            <h2 className="text-lg font-black text-white leading-tight flex items-center gap-2">KHAN IT <span className="bg-red-500 text-[10px] px-1.5 py-0.5 rounded-md">V26</span></h2>
            <p className="text-[9px] text-white/80 uppercase tracking-widest font-black">সেন্টার অ্যাডমিন</p>
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          {[{ name: 'ড্যাশবোর্ড', icon: LayoutDashboard }, { name: 'শিক্ষার্থী', icon: Users }, { name: 'হিসাব-নিকাশ', icon: DollarSign }, { name: 'ইভেন্ট', icon: CalendarIcon }, { name: 'সেটিংস', icon: Settings }].map((item) => (
            <button key={item.name} onClick={() => { setActiveTab(item.name); setShowNotificationDropdown(false); }} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${activeTab === item.name ? 'bg-white/10 text-white font-bold shadow-inner border-l-4 border-white' : 'text-white/70 hover:bg-white/5 font-medium'}`}>
              <item.icon size={20} />{item.name}
            </button>
          ))}
        </nav>

        {/* নোটিফিকেশন বেল, ডার্ক মোড এবং লগআউট কন্ট্রোল সাইডবারের নিচে স্থাপন */}
        <div className="p-4 m-4 rounded-2xl bg-white/10 shadow-md space-y-3 relative">
          
          {/* নোটিফিকেশন বাটন */}
          <div className="relative w-full">
            <button 
              onClick={() => setShowNotificationDropdown(!showNotificationDropdown)} 
              className="w-full flex items-center justify-between gap-2 py-2 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold transition-all text-xs"
            >
              <span className="flex items-center gap-2">
                <Bell size={14} /> নোটিফিকেশন
              </span>
              {unreadNotifCount > 0 && (
                <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">{unreadNotifCount}</span>
              )}
            </button>

            {showNotificationDropdown && (
              <div className={`absolute bottom-full left-0 mb-2 w-56 rounded-2xl shadow-2xl z-50 p-4 border transition-all ${darkMode ? 'bg-[#181630] border-indigo-900 text-white' : 'bg-white border-slate-200 text-slate-800'}`}>
                <div className="flex justify-between items-center pb-2 border-b border-gray-100 dark:border-indigo-950 mb-2">
                  <h4 className="font-bold text-xs">নোটিফিকেশন</h4>
                  <button onClick={() => setNotifications(notifications.map(n => ({ ...n, read: true })))} className="text-[10px] text-indigo-500 font-bold">সব পঠিত</button>
                </div>
                <div className="space-y-2.5 max-h-40 overflow-y-auto pr-1">
                  {notifications.map(n => (
                    <div key={n.id} className={`p-2 rounded-xl text-[10px] transition-colors ${n.read ? 'opacity-60' : 'bg-indigo-500/10 border-l-2 border-indigo-500'}`}>
                      <p className="font-medium">{n.text}</p>
                    </div>
                  ))}
                  {notifications.length === 0 && (
                    <p className="text-[10px] text-center text-gray-400">কোনো নোটিফিকেশন নেই</p>
                  )}
                </div>
              </div>
            )}
          </div>

          <button 
            onClick={() => setDarkMode(!darkMode)} 
            className="w-full flex items-center justify-center gap-2 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold transition-all text-xs"
          >
            {darkMode ? <Sun size={14} className="text-yellow-400" /> : <Moon size={14} />}
            {darkMode ? 'লাইট মোড করুন' : 'ডার্ক মোড করুন'}
          </button>

          <button onClick={handleLogout} className="w-full flex items-center justify-center gap-2 py-2 rounded-xl bg-white/10 hover:bg-red-500 text-white font-bold transition-all text-xs">
            <LogOut size={14} /> লগআউট করুন
          </button>
        </div>
      </aside>

      {/* --- মেইন কন্টেন্ট --- */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {/* টপ হেডার */}
        <header className={`no-print h-20 flex-shrink-0 z-40 flex items-center justify-between px-6 sm:px-8 border-b transition-colors duration-300 ${darkMode ? 'bg-[#0f0e1d] border-indigo-950/40' : 'bg-white border-slate-100'}`}>
          <div className="flex items-center gap-4 flex-1">
            <h1 className="text-xl sm:text-2xl font-black text-[#5D3FD3] flex items-center gap-2">
              KHAN IT & COMPUTER <span className="text-xs bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 px-2 py-1 rounded-full border border-indigo-200 dark:border-indigo-700 shadow-sm">Version 26</span>
            </h1>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold">{adminUser}</p>
              <p className="text-[10px] text-gray-500">অ্যাডমিন (V26)</p>
            </div>
          </div>
        </header>

        {/* --- ড্যাশবোর্ড ভিউ --- */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 print-area">
          
          {activeTab === 'ড্যাশবোর্ড' && (
            <div className="space-y-6 max-w-7xl mx-auto print-list-view">
              <div className="flex justify-between items-center">
                <div><h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">সেন্টার ড্যাশবোর্ড</h1></div>
                <Button icon={Plus} onClick={() => {setActiveTab('শিক্ষার্থী'); openStudentModal();}}>নতুন ভর্তি</Button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { title: 'মোট শিক্ষার্থী', value: students.length, icon: Users, color: 'text-[#5D3FD3]', bg: 'bg-[#5D3FD3]/10' },
                  { title: 'চলমান কোর্স', value: activeCoursesCount, icon: BookOpen, color: 'text-blue-500', bg: 'bg-blue-500/10' },
                  { title: 'মোট আয় (রিসিভড)', value: `৳ ${totalRevenue.toLocaleString()}`, icon: DollarSign, color: 'text-green-500', bg: 'bg-green-500/10' },
                  { title: 'সর্বমোট বাকি (Due)', value: `৳ ${totalDueAll.toLocaleString()}`, icon: Clock, color: 'text-red-500', bg: 'bg-red-500/10' },
                ].map((stat, i) => (
                  <div key={i} className={`p-6 rounded-3xl shadow-sm border ${darkMode ? 'bg-[#181630] border-indigo-950/60' : 'bg-white border-slate-100'}`}>
                    <div className={`p-3 rounded-2xl w-max mb-4 ${stat.bg} ${stat.color}`}><stat.icon size={24} /></div>
                    <h3 className="text-3xl font-black mb-1">{stat.value}</h3>
                    <p className="text-sm text-gray-500 font-semibold">{stat.title}</p>
                  </div>
                ))}
              </div>
              <div className={`p-6 rounded-3xl border ${darkMode ? 'bg-[#181630] border-indigo-950/60' : 'bg-white'}`}>
                <h3 className="text-lg font-bold mb-4">পারফরমেন্স চার্ট</h3>
                <PerformanceChart isDark={darkMode} />
              </div>
            </div>
          )}

          {/* View: STUDENTS (শিক্ষার্থী) */}
          {activeTab === 'শিক্ষার্থী' && (
            <div className="space-y-6 max-w-7xl mx-auto print-list-view">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 no-print">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">শিক্ষার্থী ম্যানেজমেন্ট</h1>
                  <p className="text-sm text-gray-500 mt-1">শিক্ষার্থীদের ভর্তি, ডাটাবেস (CSV) আপডেট এবং হিসাব ট্র্যাক করুন।</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <input type="file" accept=".csv" ref={fileInputRef} onChange={handleImportCSV} className="hidden" />
                  <Button variant="secondary" icon={UploadCloud} onClick={() => fileInputRef.current.click()}>CSV আপলোড (Import)</Button>
                  <Button variant="secondary" icon={Download} onClick={handleExportCSV}>CSV ডাউনলোড</Button>
                  <Button icon={Plus} onClick={() => openStudentModal()}>নতুন ভর্তি</Button>
                </div>
              </div>

              {/* টেবিল */}
              <div className={`rounded-3xl shadow-sm border overflow-hidden ${darkMode ? 'bg-[#181630] border-indigo-950/60' : 'bg-white border-slate-100'}`}>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse whitespace-nowrap">
                    <thead>
                      <tr className={`border-b text-sm uppercase tracking-wider ${darkMode ? 'bg-indigo-950/40 border-indigo-900/40 text-indigo-400' : 'bg-slate-50 border-slate-200 text-slate-600'}`}>
                        <th className="p-4 sm:px-6 sm:py-4 font-semibold">নাম</th>
                        <th className="p-4 sm:px-6 sm:py-4 font-semibold">কোর্সসমূহ</th>
                        <th className="p-4 sm:px-6 sm:py-4 font-semibold">মোট কোর্স ফি</th>
                        <th className="p-4 sm:px-6 sm:py-4 font-semibold text-emerald-600">জমা (Paid)</th>
                        <th className="p-4 sm:px-6 sm:py-4 font-semibold text-red-500">বাকি (Due)</th>
                        <th className="p-4 sm:px-6 sm:py-4 font-semibold text-right no-print">অ্যাকশন</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-indigo-950/40">
                      {studentsWithFinancials.map((student) => (
                        <tr key={student.id} className="hover:bg-slate-500/5 transition-colors">
                          <td className="p-4 sm:px-6 sm:py-4 font-bold text-slate-800 dark:text-gray-100">{student.name}<span className="block text-xs font-normal text-gray-500">{student.phone}</span></td>
                          <td className="p-4 sm:px-6 sm:py-4 text-xs font-medium max-w-xs truncate" title={Array.isArray(student.course) ? student.course.join(', ') : student.course}>
                            {Array.isArray(student.course) ? student.course.join(', ') : student.course}
                          </td>
                          <td className="p-4 sm:px-6 sm:py-4 text-sm font-black text-indigo-600 dark:text-indigo-400">৳ {(student.courseFee || 0).toLocaleString()}</td>
                          <td className="p-4 sm:px-6 sm:py-4 text-sm font-black text-emerald-600 dark:text-emerald-400">৳ {(student.paidAmount || 0).toLocaleString()}</td>
                          <td className="p-4 sm:px-6 sm:py-4 text-sm font-black text-red-500">৳ {(student.dueAmount || 0).toLocaleString()}</td>
                          <td className="p-4 sm:px-6 sm:py-4 text-right no-print">
                            <button onClick={() => openStudentModal(student)} className="p-2 mx-1 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400"><Edit size={16} /></button>
                            <button onClick={() => setStudentToDelete(student)} className="p-2 mx-1 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400"><Trash2 size={16} /></button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* View: FINANCE (হিসাব-নিকাশ) */}
          {activeTab === 'হিসাব-নিকাশ' && (
            <div className="space-y-6 max-w-7xl mx-auto print-list-view">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 no-print">
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">হিসাব-নিকাশ ও ক্যাশ মেমো</h1>
                <div className="flex gap-3">
                  <Button variant="secondary" icon={Download} onClick={handleExportFinanceCSV}>হিসাব এক্সেল ডাউনলোড</Button>
                  <Button icon={Plus} onClick={() => setIsFeeModalOpen(true)}>ফি সংগ্রহ (৳)</Button>
                </div>
              </div>

              <div className={`rounded-3xl shadow-sm border overflow-hidden ${darkMode ? 'bg-[#181630] border-indigo-950/60' : 'bg-white border-slate-100'}`}>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse whitespace-nowrap">
                    <thead>
                      <tr className={`border-b text-sm uppercase ${darkMode ? 'bg-indigo-950/40 text-indigo-400' : 'bg-slate-50 text-slate-500'}`}>
                        <th className="p-4 sm:px-6 sm:py-4 font-semibold">শিক্ষার্থীর নাম</th>
                        <th className="p-4 sm:px-6 sm:py-4 font-semibold">কোর্স</th>
                        <th className="p-4 sm:px-6 sm:py-4 font-semibold">মাধ্যম ও তারিখ</th>
                        <th className="p-4 sm:px-6 sm:py-4 font-semibold text-right">পরিমাণ (৳)</th>
                        <th className="p-4 sm:px-6 sm:py-4 font-semibold text-right no-print">অ্যাকশন</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-indigo-950/40">
                      {transactions.map((tx) => (
                        <tr key={tx.id} className="hover:bg-slate-500/5">
                          <td className="p-4 sm:px-6 sm:py-4 font-bold">{tx.studentName}</td>
                          <td className="p-4 sm:px-6 sm:py-4 text-sm truncate max-w-[150px]">{tx.course}</td>
                          <td className="p-4 sm:px-6 sm:py-4 text-sm"><span className="px-2 py-1 bg-indigo-50 dark:bg-indigo-900/40 rounded-md text-xs font-bold">{tx.method}</span> • {tx.date}</td>
                          <td className="p-4 sm:px-6 sm:py-4 text-right font-black text-emerald-600">৳ {tx.amount.toLocaleString()}</td>
                          <td className="p-4 sm:px-6 sm:py-4 text-right no-print">
                            <div className="flex justify-end gap-2">
                              <button onClick={() => setActiveReceipt(tx)} className="p-2 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-100 dark:bg-emerald-900/20"><FileText size={16} /></button>
                              <button onClick={() => setTransactionToDelete(tx)} className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-900/20"><Trash2 size={16} /></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* View: EVENTS (ইভেন্ট) */}
          {activeTab === 'ইভেন্ট' && (
            <div className="space-y-6 max-w-7xl mx-auto print-list-view animate-in fade-in">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 no-print">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">ইভেন্ট প্ল্যানার</h1>
                  <p className="text-sm text-gray-500 mt-1">সেন্টারের সেমিনার, ওয়ার্কশপ এবং ইভেন্ট পরিচালনা করুন।</p>
                </div>
                <Button icon={Plus} onClick={() => setIsEventModalOpen(true)}>নতুন ইভেন্ট যোগ করুন</Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {events.map((evt) => (
                  <div key={evt.id} className={`p-6 rounded-3xl border flex flex-col justify-between transition-all hover:shadow-md ${darkMode ? 'bg-[#181630] border-indigo-950/60' : 'bg-white border-slate-100'}`}>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-indigo-500/10 text-[#5D3FD3]">{evt.type}</span>
                        <span className="text-xs text-gray-400 font-bold">{evt.date}</span>
                      </div>
                      <h3 className="text-lg font-bold tracking-tight">{evt.title}</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{evt.desc}</p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-gray-100 dark:border-indigo-950/40 flex justify-end">
                      <button onClick={() => {
                         setEvents(events.filter(e => e.id !== evt.id));
                         addNotification(`ইভেন্ট ডিলিট করা হয়েছে: ${evt.title}`);
                         setToast("ইভেন্টটি সফলভাবে মুছে ফেলা হয়েছে!");
                      }} className="p-2 rounded-xl text-red-500 hover:bg-red-500/10 transition-colors">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
                {events.length === 0 && (
                  <div className="col-span-full py-16 text-center text-gray-400">
                    <CalendarIcon size={48} className="mx-auto text-gray-300 mb-3" />
                    <p className="font-bold">কোনো ইভেন্ট নেই। তৈরি করতে ওপরে 'নতুন ইভেন্ট যোগ করুন' ক্লিক করুন।</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* View: SETTINGS (সেটিংস) */}
          {activeTab === 'সেটিংস' && (
            <div className="space-y-6 max-w-2xl mx-auto print-list-view">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">সিস্টেম সেটিংস</h1>
              <div className={`p-6 rounded-3xl border ${darkMode ? 'bg-[#181630] border-indigo-950/60' : 'bg-white border-slate-100 shadow-sm'}`}>
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><Shield size={20} className="text-indigo-500" /> অ্যাডমিন লগইন তথ্য</h3>
                <form onSubmit={handleUpdateSettings} className="space-y-4">
                  <div><label className="block text-sm font-semibold mb-1">অ্যাডমিন ইউজারনেম</label><input type="text" value={settingsUser} onChange={(e) => setSettingsUser(e.target.value)} className={`w-full p-3 rounded-xl border focus:outline-none focus:ring-2 ${darkMode ? 'bg-[#1e1b40] border-indigo-950/60 text-white' : 'bg-slate-50'}`} required /></div>
                  <div><label className="block text-sm font-semibold mb-1">নতুন পাসওয়ার্ড (ঐচ্ছিক)</label><input type="password" value={settingsNewPass} onChange={(e) => setSettingsNewPass(e.target.value)} className={`w-full p-3 rounded-xl border focus:outline-none focus:ring-2 ${darkMode ? 'bg-[#1e1b40] border-indigo-950/60 text-white' : 'bg-slate-50'}`} /></div>
                  <div><label className="block text-sm font-semibold mb-1">কনফার্ম পাসওয়ার্ড</label><input type="password" value={settingsConfirmPass} onChange={(e) => setSettingsConfirmPass(e.target.value)} className={`w-full p-3 rounded-xl border focus:outline-none focus:ring-2 ${darkMode ? 'bg-[#1e1b40] border-indigo-950/60 text-white' : 'bg-slate-50'}`} /></div>
                  <div className="pt-4 flex justify-end"><Button type="submit">সেটিংস আপডেট করুন</Button></div>
                </form>
              </div>

              {/* সেটিংসের মধ্যেও ডার্ক মোড অন/অফ বাটন */}
              <div className={`p-6 rounded-3xl border ${darkMode ? 'bg-[#181630] border-indigo-950/60' : 'bg-white border-slate-100 shadow-sm'}`}>
                <h3 className="text-lg font-bold mb-4">ডিসপ্লে থিম</h3>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">থিম পরিবর্তন করুন</span>
                  <button 
                    onClick={() => setDarkMode(!darkMode)} 
                    className={`p-3 rounded-xl flex items-center gap-2 font-semibold ${darkMode ? 'bg-yellow-400/20 text-yellow-400' : 'bg-[#5D3FD3]/10 text-[#5D3FD3]'}`}
                  >
                    {darkMode ? <Sun size={18} /> : <Moon size={18} />}
                    {darkMode ? 'লাইট মোড অন করুন' : 'ডার্ক মোড অন করুন'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* --- রিয়েল-টাইম ক্যানভাস ও প্রিন্ট এরিয়া (Cash Memo / Pay Slip) --- */}
          {activeReceipt && (
            <div className="hidden print-area flex-col space-y-12 w-full max-w-4xl mx-auto p-4 text-black bg-white font-sans payslip-print-block">
              {/* @media print formatting standard */}
              <div className="border-2 border-gray-400 p-8 rounded-xl relative bg-white">
                <span className="absolute top-2 right-4 text-xs font-bold uppercase text-gray-500">Student Copy</span>
                
                <div className="flex justify-between items-center border-b-2 border-[#5D3FD3] pb-4 mb-6">
                  <div>
                    <h1 className="text-2xl font-black text-[#5D3FD3]">KHAN IT & COMPUTER TRAINING CENTER</h1>
                    <p className="text-xs font-semibold text-gray-700">পল্লি বিদ্যুৎ এর মোর, শাহী মসজিদ , বন্দর, নারায়ণগঞ্জ</p>
                    <p className="text-xs font-bold text-gray-800">CALL- 01624382416 , 01798853079</p>
                  </div>
                  <div className="text-right">
                    <h2 className="text-lg font-bold">CASH MEMO</h2>
                    <p className="text-sm font-mono mt-1">#TX-{activeReceipt.id}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-base mb-6">
                  <div><p className="text-gray-600 text-sm">Student Name:</p><p className="font-bold text-lg">{activeReceipt.studentName}</p></div>
                  <div><p className="text-gray-600 text-sm">Enrolled Course:</p><p className="font-bold">{activeReceipt.course}</p></div>
                  <div><p className="text-gray-600 text-sm">Date & Method:</p><p className="font-bold">{activeReceipt.date} • {activeReceipt.method}</p></div>
                </div>
                <table className="w-full text-left border-collapse border border-gray-300 text-lg mb-8">
                  <thead><tr className="bg-gray-100"><th className="p-3 border border-gray-300">Description</th><th className="p-3 border border-gray-300 text-right">Amount (BDT)</th></tr></thead>
                  <tbody><tr><td className="p-3 border border-gray-300">Course / Admission Fee</td><td className="p-3 border border-gray-300 text-right font-bold">৳ {activeReceipt.amount.toLocaleString()}</td></tr></tbody>
                </table>
                <div className="flex justify-between items-end pt-10">
                  <div className="text-center w-40 border-t border-black pt-2 font-bold text-sm">Student Signature</div>
                  <div className="text-center w-48 border-t border-black pt-2 font-bold text-[#5D3FD3] text-sm">Authorized Authority</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* --- মডাল লেয়ার --- */}

      {/* স্টুডেন্ট অ্যাড/এডিট মডাল */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm no-print overflow-y-auto">
          <div className={`w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden my-auto ${darkMode ? 'bg-[#181630] border border-indigo-950/60' : 'bg-white'}`}>
            <div className="flex justify-between items-center p-6 border-b border-gray-100 dark:border-indigo-950/40">
              <h2 className="text-xl font-bold">{editingStudent ? 'শিক্ষার্থীর তথ্য এডিট' : 'নতুন ভর্তি ফর্ম'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="p-2 rounded-full hover:bg-slate-500/10"><X size={20} /></button>
            </div>
            <form onSubmit={saveStudent} className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="sm:col-span-2"><label className="block text-sm font-semibold mb-1">শিক্ষার্থীর পূর্ণ নাম</label><input name="name" defaultValue={editingStudent?.name} required className={`w-full p-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#5D3FD3] ${darkMode ? 'bg-[#1e1b40] border-indigo-950/60' : 'bg-slate-50'}`} /></div>
                <div className="sm:col-span-2 bg-indigo-500/5 border border-indigo-500/20 p-4 rounded-xl">
                  <label className="block text-sm font-bold mb-3 flex items-center gap-2 text-[#5D3FD3]"><CheckSquare size={18}/> কোর্স সিলেক্ট করুন (একাধিক সম্ভব)</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-40 overflow-y-auto pr-2">
                    {coursesList.map(course => (
                      <label key={course} className="flex items-center gap-3 cursor-pointer p-2 hover:bg-indigo-500/10 rounded-lg">
                        <input type="checkbox" checked={selectedCourses.includes(course)} onChange={() => toggleCourseSelection(course)} className="w-5 h-5 rounded text-indigo-600 focus:ring-indigo-500" />
                        <span className="text-sm font-medium">{course}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div><label className="block text-sm font-semibold mb-1">মোট কোর্স ফি (৳)</label><input type="number" name="courseFee" defaultValue={editingStudent?.courseFee} required className={`w-full p-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#5D3FD3] ${darkMode ? 'bg-[#1e1b40] border-indigo-950/60' : 'bg-slate-50'}`} /></div>
                {!editingStudent && (<div><label className="block text-sm font-semibold mb-1 text-emerald-600">ভর্তির সময় জমা (৳)</label><input type="number" name="initialPayment" defaultValue={0} className={`w-full p-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-emerald-500 ${darkMode ? 'bg-[#1e1b40] border-indigo-950/60' : 'bg-slate-50'}`} /></div>)}
                <div><label className="block text-sm font-semibold mb-1">মোবাইল নাম্বার</label><input name="phone" defaultValue={editingStudent?.phone} required className={`w-full p-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#5D3FD3] ${darkMode ? 'bg-[#1e1b40]' : 'bg-slate-50'}`} /></div>
                <div><label className="block text-sm font-semibold mb-1">ভর্তির তারিখ</label><input type="date" name="joinDate" defaultValue={editingStudent?.joinDate || new Date().toISOString().split('T')[0]} required className={`w-full p-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#5D3FD3] ${darkMode ? 'bg-[#1e1b40]' : 'bg-slate-50'}`} /></div>
                <div><label className="block text-sm font-semibold mb-1">স্ট্যাটাস</label><select name="status" defaultValue={editingStudent?.status || 'Active'} className={`w-full p-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#5D3FD3] ${darkMode ? 'bg-[#1e1b40]' : 'bg-slate-50'}`}><option value="Active">Active</option><option value="Inactive">Inactive</option></select></div>
                <div><label className="block text-sm font-semibold mb-1">ঠিকানা</label><input name="address" defaultValue={editingStudent?.address} className={`w-full p-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#5D3FD3] ${darkMode ? 'bg-[#1e1b40]' : 'bg-slate-50'}`} /></div>
                <div><label className="block text-sm font-semibold mb-1">জন্ম তারিখ</label><input type="date" name="dob" defaultValue={editingStudent?.dob} className={`w-full p-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#5D3FD3] ${darkMode ? 'bg-[#1e1b40]' : 'bg-slate-50'}`} /></div>
                <div><label className="block text-sm font-semibold mb-1">শিক্ষাগত যোগ্যতা</label><input name="education" defaultValue={editingStudent?.education} className={`w-full p-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#5D3FD3] ${darkMode ? 'bg-[#1e1b40]' : 'bg-slate-50'}`} /></div>
                <div><label className="block text-sm font-semibold mb-1">কোর্সের মেয়াদ</label><input name="duration" defaultValue={editingStudent?.duration} className={`w-full p-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#5D3FD3] ${darkMode ? 'bg-[#1e1b40]' : 'bg-slate-50'}`} /></div>
              </div>
              <div className="pt-6 flex justify-end gap-3"><Button variant="ghost" onClick={() => setIsModalOpen(false)}>বাতিল</Button><Button type="submit">{editingStudent ? 'আপডেট করুন' : 'ভর্তি নিশ্চিত করুন'}</Button></div>
            </form>
          </div>
        </div>
      )}

      {/* ফি সংগ্রহ মডাল */}
      {isFeeModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm no-print">
          <div className={`w-full max-w-lg rounded-3xl shadow-2xl ${darkMode ? 'bg-[#181630]' : 'bg-white'}`}>
             <div className="flex justify-between items-center p-6 border-b border-gray-100 dark:border-indigo-950/40"><h2 className="text-xl font-bold flex items-center gap-2"><DollarSign className="text-emerald-500" /> ফি সংগ্রহ করুন (৳)</h2><button onClick={() => setIsFeeModalOpen(false)} className="p-2 rounded-full hover:bg-slate-500/10"><X size={20} /></button></div>
             <form onSubmit={handleCollectFee} className="p-6 space-y-4">
              <div><label className="block text-sm font-semibold mb-1">শিক্ষার্থী</label>
                <select name="studentId" value={selectedStudentId} onChange={(e) => setSelectedStudentId(e.target.value)} className={`w-full p-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#5D3FD3] ${darkMode ? 'bg-[#1e1b40]' : 'bg-slate-50'}`}>
                  <option value="">-- সিলেক্ট করুন --</option>{students.map(s => (<option key={s.id} value={s.id}>{s.name} ({s.phone})</option>))}
                </select>
              </div>
<div className="grid grid-cols-1 gap-4">
                    {!selectedStudentId && (
                      <div>
                        <label className="block text-sm font-semibold mb-1">অন্যান্য শিক্ষার্থীর নাম</label>
                        <input name="customStudentName" placeholder="নাম লিখুন" className={`w-full p-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#5D3FD3] ${darkMode ? 'bg-[#1e1b40]' : 'bg-slate-50'}`} />
                      </div>
                    )}
                    <div>
                      <label className="block text-sm font-semibold mb-1">কোর্স</label>
                      <input name="course" readOnly value={selectedFeeCourse} placeholder="প্রথমে শিক্ষার্থী নির্বাচন করুন" className={`w-full p-3 rounded-xl border bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white`} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold mb-1">ফি মাস</label>
                        <select name="feeMonth" defaultValue={monthsList[new Date().getMonth()]} className={`w-full p-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#5D3FD3] ${darkMode ? 'bg-[#1e1b40]' : 'bg-slate-50'}`}>
                          {monthsList.map((month) => <option key={month} value={month}>{month}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-1">ফি বছর</label>
                        <input type="number" name="feeYear" defaultValue={new Date().getFullYear()} min="2000" className={`w-full p-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#5D3FD3] ${darkMode ? 'bg-[#1e1b40]' : 'bg-slate-50'}`} />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-1">পেমেন্ট তারিখ</label>
                      <input type="date" name="payDate" defaultValue={new Date().toISOString().split('T')[0]} className={`w-full p-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#5D3FD3] ${darkMode ? 'bg-[#1e1b40]' : 'bg-slate-50'}`} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div><label className="block text-sm font-semibold mb-1">জমার পরিমাণ (৳)</label><input type="number" name="amount" required min="1" className={`w-full p-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#5D3FD3] ${darkMode ? 'bg-[#1e1b40]' : 'bg-slate-50'}`} /></div>
                      <div><label className="block text-sm font-semibold mb-1">মাধ্যম</label><select name="method" className={`w-full p-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#5D3FD3] ${darkMode ? 'bg-[#1e1b40]' : 'bg-slate-50'}`}><option value="Cash">Cash</option><option value="bKash">bKash</option></select></div>
                    </div>
                  </div>
                  <div className="pt-4 flex justify-end gap-3"><Button variant="ghost" onClick={() => setIsFeeModalOpen(false)}>বাতিল</Button><Button type="submit">নিশ্চিত করুন</Button></div>
                </form>
              </div>
            </div>
          )}

      {/* নতুন ইভেন্ট যোগ করার মডাল */}
      {isEventModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm no-print overflow-y-auto">
          <div className={`w-full max-w-md rounded-3xl shadow-2xl overflow-hidden my-auto ${darkMode ? 'bg-[#181630] border border-indigo-950/60' : 'bg-white'}`}>
            <div className={`flex justify-between items-center p-6 border-b ${darkMode ? 'border-indigo-950/40' : 'border-slate-100'}`}>
              <h2 className="text-xl font-bold flex items-center gap-2"><CalendarIcon className="text-indigo-500" /> নতুন ইভেন্ট যোগ করুন</h2>
              <button onClick={() => setIsEventModalOpen(false)} className="p-2 rounded-full hover:bg-slate-500/10"><X size={20} /></button>
            </div>
            
            <form onSubmit={handleCreateEventSubmit} className="p-6 space-y-4">
              <div><label className="block text-sm font-semibold mb-1">ইভেন্ট টাইটেল</label><input name="evtTitle" required className={`w-full p-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#5D3FD3] ${darkMode ? 'bg-[#1e1b40]' : 'bg-slate-50'}`} placeholder="যেমন: নতুন ব্যাচ ওরিয়েন্টেশন" /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-semibold mb-1">তারিখ</label><input type="date" name="evtDate" required className={`w-full p-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#5D3FD3] ${darkMode ? 'bg-[#1e1b40]' : 'bg-slate-50'}`} /></div>
                <div>
                  <label className="block text-sm font-semibold mb-1">টাইপ</label>
                  <select name="evtType" className={`w-full p-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#5D3FD3] ${darkMode ? 'bg-[#1e1b40]' : 'bg-slate-50'}`}>
                    <option value="Workshop">Workshop</option><option value="Event">Event</option><option value="Seminar">Seminar</option>
                  </select>
                </div>
              </div>
              <div><label className="block text-sm font-semibold mb-1">বিবরণ</label><textarea name="evtDesc" rows="3" className={`w-full p-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#5D3FD3] ${darkMode ? 'bg-[#1e1b40]' : 'bg-slate-50'}`} placeholder="ইভেন্টের বিস্তারিত তথ্য লিখুন..." /></div>
              <div className="pt-4 flex justify-end gap-3"><Button variant="ghost" onClick={() => setIsEventModalOpen(false)}>বাতিল</Button><Button type="submit">সেভ করুন</Button></div>
            </form>
          </div>
        </div>
      )}

      {/* মডার্ন পে স্লিপ প্রিভিউ ও ডাউনলোড মডাল */}
      {activeReceipt && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm no-print overflow-y-auto">
          <div className={`w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden my-auto ${darkMode ? 'bg-[#181630] border border-indigo-950/60' : 'bg-white text-slate-800'}`}>
            <div className={`flex justify-between items-center p-6 border-b ${darkMode ? 'border-indigo-950/40' : 'border-slate-100'}`}>
              <h2 className="text-xl font-bold flex items-center gap-2"><FileText className="text-[#5D3FD3]" /> ক্যাশ মেমো রিসিট</h2>
              <button onClick={() => setActiveReceipt(null)} className="p-2 rounded-full hover:bg-slate-500/10"><X size={20} /></button>
            </div>
            <div className="p-6 space-y-6">
              <div className={`p-8 rounded-2xl border ${darkMode ? 'bg-indigo-950/20 border-indigo-900/40' : 'bg-slate-50 border-slate-200'}`}>
                <div className="flex justify-between items-start pb-4 border-b border-gray-300 dark:border-indigo-950/40 mb-6">
                  <div>
                    <h3 className="text-2xl font-black text-[#5D3FD3]">KHAN IT & COMPUTER TRAINING CENTER</h3>
                    <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">Training Center</p>
                    <p className="text-xs font-semibold text-gray-600">পল্লি বিদ্যুৎ এর মোর, শাহী মসজিদ , বন্দর, নারায়ণগঞ্জ</p>
                    <p className="text-xs font-bold text-gray-800">CALL- 01624382416 , 01798853079</p>
                  </div>
                  <div className="text-right"><p className="text-xs text-gray-400 font-bold uppercase">Txn ID</p><p className="font-mono font-black text-lg">#TX-{activeReceipt.id}</p></div>
                </div>
                <div className="grid grid-cols-2 gap-y-6 gap-x-4 text-base">
                  <div><span className="text-gray-400 block text-xs font-bold uppercase mb-1">শিক্ষার্থীর নাম</span><strong className="text-lg">{activeReceipt.studentName}</strong></div>
                  <div><span className="text-gray-400 block text-xs font-bold uppercase mb-1">কোর্স</span><strong className="text-lg">{activeReceipt.course}</strong></div>
                  <div className="col-span-2 bg-emerald-500/10 p-4 rounded-xl border border-emerald-500/20 flex justify-between items-center mt-2">
                    <span className="text-emerald-700 dark:text-emerald-400 font-black text-lg">সর্বমোট জমা (Paid)</span>
                    <strong className="text-emerald-600 dark:text-emerald-400 text-3xl">৳ {activeReceipt.amount.toLocaleString()}</strong>
                  </div>
                </div>
              </div>
              <div className="bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 p-3 rounded-xl text-sm font-semibold flex items-center gap-2 border border-blue-200 dark:border-blue-800">
                💡 PDF সেভ করতে: 'PDF / প্রিন্ট' বাটনে ক্লিক করে ডেস্টিনেশন হিসেবে "Save as PDF" সিলেক্ট করুন।
              </div>
              <div className="flex flex-wrap justify-end gap-3 modal-action-bar">
                <Button variant="ghost" onClick={() => setActiveReceipt(null)}>বন্ধ করুন</Button>
                <Button variant="secondary" icon={FileImage} onClick={() => handleSimulateJpegDownload(activeReceipt)}>JPG ডাউনলোড</Button>
                <Button variant="primary" icon={Printer} onClick={handlePrint}>PDF / প্রিন্ট (A4)</Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ডিলিট কনফার্মেশন */}
      {studentToDelete && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm no-print">
          <div className={`w-full max-w-md p-6 rounded-3xl shadow-2xl ${darkMode ? 'bg-[#181630]' : 'bg-white'}`}>
            <h3 className="text-xl font-bold text-red-500 mb-4">ডিলিট কনফার্মেশন</h3>
            <p className="mb-6">আপনি কি নিশ্চিত যে <strong>{studentToDelete.name}</strong> এর সকল তথ্য মুছে ফেলতে চান?</p>
            <div className="flex justify-end gap-3"><Button variant="ghost" onClick={() => setStudentToDelete(null)}>বাতিল</Button><Button variant="danger" onClick={handleConfirmDelete}>মুছে ফেলুন</Button></div>
          </div>
        </div>
      )}

      {/* ট্রানজেকশন ডিলিট কনফার্মেশন */}
      {transactionToDelete && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm no-print">
          <div className={`w-full max-w-md p-6 rounded-3xl shadow-2xl ${darkMode ? 'bg-[#181630]' : 'bg-white'}`}>
            <h3 className="text-xl font-bold text-red-500 mb-4">লেনদেন ডিলিট কনফার্মেশন</h3>
            <p className="mb-6">আপনি কি নিশ্চিত যে <strong>{transactionToDelete.studentName}</strong> এর <strong>৳ {transactionToDelete.amount}</strong> টাকার পেমেন্ট রেকর্ডটি মুছে ফেলতে চান?</p>
            <div className="flex justify-end gap-3"><Button variant="ghost" onClick={() => setTransactionToDelete(null)}>বাতিল</Button><Button variant="danger" onClick={handleConfirmTxDelete}>মুছে ফেলুন</Button></div>
          </div>
        </div>
      )}

    </div>
  );
}