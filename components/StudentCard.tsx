'use client';

import { Student } from '@/types/students';
import { CheckCircle2, MessageCircle, ArrowRight } from 'lucide-react';

interface StudentCardProps {
  student: Student;
  onSelect: (student: Student) => void;
  onDirectChat: (student: Student, e: React.MouseEvent) => void;
}

export default function StudentCard({ student, onSelect, onDirectChat }: StudentCardProps) {
  return (
    <div 
      onClick={() => onSelect(student)}
      className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-200 p-5 cursor-pointer flex flex-col justify-between group"
    >
      <div>
        {/* Header Kartu: Foto & Status */}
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

        {/* Bio Singkat */}
        <p className="text-xs text-slate-600 line-clamp-2 mb-4 leading-relaxed">
          &ldquo;{student.bio}&rdquo;
        </p>

        {/* Daftar Skill / Tech Stack */}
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

      {/* Footer Aksi Kartu */}
      <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-emerald-600 text-xs font-medium">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Siap Kolaborasi</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={(e) => onDirectChat(student, e)}
            className="p-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-600 transition"
            title="Kirim Pesan"
          >
            <MessageCircle className="w-4 h-4" />
          </button>
          <span className="text-xs font-semibold text-blue-600 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
            Detail <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </div>
  );
}