'use client';
import { useState } from 'react';
import { Student } from '@/types/students';
import { X, Send } from 'lucide-react';

interface ChatMessage {
  sender: 'user' | 'peer';
  text: string;
  time: string;
}

interface ChatDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeStudent: Student | null;
}

export default function ChatDrawer({ isOpen, onClose, activeStudent }: ChatDrawerProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { sender: 'peer', text: 'Halo! Ada info lomba apa yang mau kamu ikuti?', time: '10:00' }
  ]);
  const [inputVal, setInputVal] = useState('');

  if (!isOpen) return null;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const newMsg: ChatMessage = {
      sender: 'user',
      text: inputVal,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages([...messages, newMsg]);
    setInputVal('');

    // Simulasi balasan otomatis demo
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
        
        {/* Header Chat */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-full overflow-hidden bg-slate-200">
              <img
                src={activeStudent?.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80"}
                alt="Avatar"
                width={40}
                height={40}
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

        {/* Daftar Pesan */}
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

        {/* Input Kirim Pesan */}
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