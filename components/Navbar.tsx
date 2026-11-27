'use client';

import { MessageSquare } from 'lucide-react';
import Image from 'next/image';
interface NavbarProps {
  onOpenChat: () => void;
  unreadCount: number;
}

export default function Navbar({ onOpenChat, unreadCount }: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm">
      <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo & Branding */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-700 flex items-center justify-center text-white shadow-md shadow-blue-200">
           <Image src="/logo.png" alt="Logo MeetMe" width={40} height={40} />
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

        {/* Tombol Chat Navigasi */}
        <button
          onClick={onOpenChat}
          className="relative p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 transition"
          title="Buka Pesan"
        >
          <MessageSquare className="w-5 h-5" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-blue-700 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-sm">
              {unreadCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}