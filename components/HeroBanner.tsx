export default function HeroBanner({ totalStudents }: { totalStudents: number }) {
  return (
    <div className="bg-blue-600 text-white rounded-2xl p-6 md:p-8 shadow-lg shadow-blue-100 relative overflow-hidden">
      {/* Aksen Background Dekoratif */}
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
            <strong className="font-bold">{totalStudents} Siswa</strong> siap diajak lomba
          </span>
        </div>
      </div>
    </div>
  );
}