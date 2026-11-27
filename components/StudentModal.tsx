'use client';
import { Student } from '@/types/students';
import { X, CheckCircle2, MessageSquare, School, BookOpen, Award } from 'lucide-react';

interface StudentModalProps {
  student: Student | null;
  onClose: () => void;
  onStartChat: (student: Student) => void;
}

export default function StudentModal({ student, onClose, onStartChat }: StudentModalProps) {
  if (!student) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl relative animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Tombol Tutup */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Banner Profil di Modal */}
        <div className="bg-blue-600 h-28 relative">
          <div className="absolute -bottom-10 left-6">
            <div className="w-20 h-20 rounded-2xl border-4 border-white overflow-hidden shadow-md bg-white">
              <img src={student.avatar} alt={student.name} width={80} height={80} className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        {/* Konten Detail */}
        <div className="pt-12 px-6 pb-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">{student.name}</h2>
              <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
                <span className="flex items-center gap-1 font-medium"><BookOpen className="w-3.5 h-3.5" /> {student.class}</span>
                <span>•</span>
                <span className="flex items-center gap-1 font-medium"><School className="w-3.5 h-3.5" /> {student.school}</span>
              </div>
            </div>
            <span className="text-xs font-semibold bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
              {student.role}
            </span>
          </div>

          {/* Status Ketersediaan */}
          <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-100 rounded-xl p-3 mb-5">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <p className="text-xs text-emerald-800 font-medium">
              Siswa ini sedang aktif mencari tim kompetisi / lomba tingkat sekolah atau nasional.
            </p>
          </div>

          {/* Deskripsi / Bio */}
          <div className="mb-5">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Tentang / Target Lomba</h4>
            <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100">
              {student.bio}
            </p>
          </div>

          {/* Keahlian & Tech Stack */}
          <div className="mb-6">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Keahlian & Teknologi</h4>
            <div className="flex flex-wrap gap-2">
              {student.skills.map((skill, index) => (
                <span key={index} className="text-xs font-medium bg-slate-100 text-slate-700 px-3 py-1.5 rounded-xl flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-blue-600" />
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Aksi Ajak Lomba */}
          <button
            onClick={() => {
              onClose();
              onStartChat(student);
            }}
            className="w-full py-3.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-2xl shadow-lg shadow-blue-200 transition flex items-center justify-center gap-2"
          >
            <MessageSquare className="w-5 h-5" />
            Ajak Lomba & Kirim Pesan
          </button>
        </div>
      </div>
    </div>
  );
}