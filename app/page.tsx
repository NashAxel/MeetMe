'use client';

import { useState, useMemo } from 'react';
import { MOCK_STUDENTS } from '@/data/mockStudents';
import { Student, SkillCategory } from '@/types/students';
import StudentModal from '@/components/StudentModal';
import ChatDrawer from '@/components/ChatDrawer';
import { Sparkles, MessageSquare, Search, BookOpen, CheckCircle2, ArrowRight, Award, School, X, Send } from 'lucide-react';

const CATEGORIES: SkillCategory[] = [
  'Semua',
  'UI/UX Design',
  'Front-End',
  'Back-End',
  'Mobile Dev',
  'Cyber Security',
  'Public Speaking'
];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClass, setSelectedClass] = useState<string>('Semua');
  
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [activeChatStudent, setActiveChatStudent] = useState<Student | null>(null);

  // Filter data berdasarkan kategori, kata kunci, dan kelas
  const filteredStudents = useMemo(() => {
    return MOCK_STUDENTS.filter((student) => {
      const matchesCategory = selectedCategory === 'Semua' || student.role === selectedCategory;
      const matchesSearch = 
        student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesClass = selectedClass === 'Semua' || student.class.startsWith(selectedClass);

      return matchesCategory && matchesSearch && matchesClass;
    });
  }, [selectedCategory, searchQuery, selectedClass]);

  const handleOpenChatWithStudent = (student: Student, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setActiveChatStudent(student);
    setChatOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans pb-16">
      {/* 1. NAVBAR */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-200">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg text-slate-900 tracking-tight">MeetMe</span>
                <span className="text-[10px] font-semibold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                  Prototipe
                </span>
              </div>
              <p className="text-xs text-slate-500">Kota Malang • SMK Telkom Malang</p>
            </div>
          </div>

          <button
            onClick={() => {
              setActiveChatStudent(null);
              setChatOpen(true);
            }}
            className="relative p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 transition"
            title="Buka Pesan"
          >
            <MessageSquare className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-blue-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-sm">
              1
            </span>
          </button>
        </div>
      </header>

      {/* KONTEN UTAMA */}
      <main className="max-w-7xl mx-auto px-4 pt-6 space-y-6">
        
        {/* 2. HERO BANNER */}
        <div className="bg-blue-600 text-white rounded-2xl p-6 md:p-8 shadow-lg shadow-blue-100 relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-blue-500/50 rounded-full blur-2xl pointer-events-none" />
          <div className="relative z-10">
            <span className="inline-block text-xs font-medium bg-blue-500/80 text-blue-50 px-3 py-1 rounded-full mb-3 backdrop-blur-sm">
              🛡️ Khusus Komunitas SMK Telkom Malang
            </span>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-2">
              Cari Teman Lomba & Kolaborasi Tim!
            </h1>
            <p className="text-blue-100 text-sm md:text-base max-w-xl mb-6 leading-relaxed">
              Temukan partner dengan skill spesifik seperti UI/UX, Backend, Frontend, hingga Public Speaker untuk persiapan kompetisi Hackathon, LKS, atau IT Fest.
            </p>
            <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl px-4 py-2.5">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-sm font-medium text-white">
                <strong className="font-bold">{MOCK_STUDENTS.length} Siswa</strong> siap diajak lomba
              </span>
            </div>
          </div>
        </div>

        {/* 3. PENCARIAN & FILTER */}
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Input Search */}
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari nama, skill (Laravel, Figma, dll)..."
                className="w-full bg-white border border-slate-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 text-sm rounded-2xl pl-11 pr-4 py-3 outline-none transition shadow-sm"
              />
            </div>

            {/* Filter Kelas */}
            <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-2xl px-4 py-2.5 shadow-sm">
              <BookOpen className="w-4 h-4 text-slate-500" />
              <span className="text-xs text-slate-500 font-medium">Kelas:</span>
              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="bg-transparent text-xs font-semibold text-slate-800 outline-none cursor-pointer"
              >
                <option value="Semua">Semua (X, XI, XII)</option>
                <option value="X">Kelas X</option>
                <option value="XI">Kelas XI</option>
                <option value="XII">Kelas XII</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100 px-3 py-1.5 rounded-xl shadow-sm">
              🏫 SMK Telkom Malang
            </span>
          </div>

          {/* Kategori Keahlian (Horizontal Scroll) */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs font-semibold px-4 py-2.5 rounded-xl transition whitespace-nowrap shadow-sm ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white shadow-blue-200'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 4. DAFTAR KARTU SISWA */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-slate-900 text-base">
              Rekomendasi Partner Lomba ({filteredStudents.length})
            </h2>
          </div>

          {filteredStudents.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {filteredStudents.map((student) => (
                <div 
                  key={student.id}
                  onClick={() => setSelectedStudent(student)}
                  className="bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-200 p-7  cursor-pointer flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className="flex items-center gap-3">
                        <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-slate-100 shrink-0 bg-slate-100">
                          <img 
                            src={student.avatar} 
                            alt={student.name}
                            className="object-cover w-full h-full group-hover:scale-105 transition duration-300" 
                          />
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-900 group-hover:text-blue-600 transition line-clamp-1">
                            {student.name}
                          </h3>
                          <p className="text-xs text-slate-500 font-medium mb-1">
                            {student.class} • {student.school}
                          </p>
                          <span className="inline-block text-[11px] font-semibold bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-md">
                            {student.role}
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 line-clamp-2 mb-4 leading-relaxed">
                      &ldquo;{student.bio}&rdquo;
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {student.skills.map((skill, index) => (
                        <span 
                          key={index}
                          className="text-[10px] font-medium bg-slate-100 text-slate-600 px-2 py-1 rounded-lg"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-emerald-600 text-xs font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Siap Kolaborasi</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => handleOpenChatWithStudent(student, e)}
                        className="p-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-600 transition"
                        title="Kirim Pesan"
                      >
                        <MessageSquare className="w-4 h-4" />
                      </button>
                      <span className="text-xs font-semibold text-blue-600 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                        Detail <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center shadow-sm">
              <p className="text-slate-500 text-sm font-medium mb-1">Tidak ada siswa yang ditemukan</p>
              <p className="text-xs text-slate-400">Coba ubah kata kunci pencarian atau kategori keahlian.</p>
            </div>
          )}
        </div>
      </main>

      {/* 5. MODAL DETAIL PROFIL */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div 
            className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl relative animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedStudent(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="bg-blue-600 h-28 relative">
              <div className="absolute -bottom-10 left-6">
                <div className="w-20 h-20 rounded-2xl border-4 border-white overflow-hidden shadow-md bg-white">
                  <img src={selectedStudent.avatar} alt={selectedStudent.name} className="w-full h-full object-cover" />
                </div>
              </div>
            </div>

            <div className="pt-12 px-6 pb-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">{selectedStudent.name}</h2>
                  <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
                    <span className="flex items-center gap-1 font-medium"><BookOpen className="w-3.5 h-3.5" /> {selectedStudent.class}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1 font-medium"><School className="w-3.5 h-3.5" /> {selectedStudent.school}</span>
                  </div>
                </div>
                <span className="text-xs font-semibold bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
                  {selectedStudent.role}
                </span>
              </div>

              <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-100 rounded-xl p-3 mb-5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <p className="text-xs text-emerald-800 font-medium">
                  Siswa ini sedang aktif mencari tim kompetisi / lomba tingkat sekolah atau nasional.
                </p>
              </div>

              <div className="mb-5">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Tentang / Target Lomba</h4>
                <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  {selectedStudent.bio}
                </p>
              </div>

              <div className="mb-6">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Keahlian & Teknologi</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedStudent.skills.map((skill, index) => (
                    <span key={index} className="text-xs font-medium bg-slate-100 text-slate-700 px-3 py-1.5 rounded-xl flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5 text-blue-600" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={() => {
                  const studentToChat = selectedStudent;
                  setSelectedStudent(null);
                  handleOpenChatWithStudent(studentToChat);
                }}
                className="w-full py-3.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-2xl shadow-lg shadow-blue-200 transition flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-5 h-5" />
                Ajak Lomba & Kirim Pesan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 6. CHAT DRAWER */}
      {chatOpen && (
        <ChatDrawerContent 
          onClose={() => setChatOpen(false)} 
          activeStudent={activeChatStudent} 
        />
      )}
    </div>
  );
}

// Sub-komponen internal untuk Drawer Chat agar tetap dalam satu file utuh
function ChatDrawerContent({ onClose, activeStudent }: { onClose: () => void; activeStudent: Student | null }) {
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'peer'; text: string; time: string }>>([
    { sender: 'peer', text: 'Halo! Ada info lomba apa yang mau kamu ikuti?', time: '10:00' }
  ]);
  const [inputVal, setInputVal] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const newMsg = {
      sender: 'user' as const,
      text: inputVal,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, newMsg]);
    setInputVal('');

    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        {
          sender: 'peer',
          text: 'Wah, menarik banget! Boleh, kita diskusikan persiapannya ya.',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex justify-end animate-in fade-in">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-full overflow-hidden bg-slate-200">
              <img 
                src={activeStudent?.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80"} 
                alt="Avatar" 
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h3 className="font-bold text-sm text-slate-900">{activeStudent?.name || "Chat Komunitas"}</h3>
              <p className="text-[11px] text-emerald-600 font-medium">Online • SMK Telkom Malang</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-slate-200 text-slate-600 transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/50">
          <div className="text-center my-2">
            <span className="text-[10px] bg-slate-200 text-slate-600 px-3 py-1 rounded-full">
              Percakapan aman khusus lingkungan SMK Telkom Malang
            </span>
          </div>

          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-xs shadow-sm ${
                msg.sender === 'user' 
                  ? 'bg-blue-600 text-white rounded-br-none' 
                  : 'bg-white text-slate-800 border border-slate-100 rounded-bl-none'
              }`}>
                <p className="leading-relaxed">{msg.text}</p>
                <span className={`block text-[9px] mt-1 text-right ${msg.sender === 'user' ? 'text-blue-100' : 'text-slate-400'}`}>
                  {msg.time}
                </span>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSend} className="p-3 border-t border-slate-100 bg-white flex items-center gap-2">
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Tulis pesan ajakan lomba..."
            className="flex-1 bg-slate-100 border border-transparent focus:border-blue-500 focus:bg-white text-xs rounded-xl px-4 py-3 outline-none transition"
          />
          <button type="submit" className="p-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition shadow-md shadow-blue-200">
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}