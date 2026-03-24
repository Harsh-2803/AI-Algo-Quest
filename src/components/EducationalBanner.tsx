'use client';

export default function EducationalBanner() {
  return (
    <div className="bg-slate-900/50 backdrop-blur-xl border border-green-300/20 mb-8 rounded-2xl p-8 max-w-5xl mx-auto shadow-2xl">
      <div className="flex items-start gap-4">
        <div className="flex-1">
          <h2 className="text-3xl font-black bg-gradient-to-r from-green-300 to-green-100 bg-clip-text text-transparent mb-4">
            Welcome to an Interactive Learning Experience
          </h2>
          <p className="text-slate-400 mb-6 leading-relaxed font-light text-lg">
            <span className="text-green-300 font-bold">AI Algo Quest</span> is a comprehensive gamified learning platform designed to teach fundamental algorithms 
            through interactive visualizations, hands-on problem solving, and detailed educational explanations. This is not just a game—
            it's a structured learning environment where every challenge teaches you real-world algorithmic concepts.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="bg-white/[0.03] border border-white/5 p-4 rounded-xl hover:bg-white/[0.05] transition-colors group">
              <p className="font-black text-green-300 text-sm uppercase tracking-widest mb-1 group-hover:text-green-200">Learn</p>
              <p className="text-xs text-slate-500 font-medium">Comprehensive algorithm explanations</p>
            </div>
            <div className="bg-white/[0.03] border border-white/5 p-4 rounded-xl hover:bg-white/[0.05] transition-colors group">
              <p className="font-black text-green-300 text-sm uppercase tracking-widest mb-1 group-hover:text-green-200">Practice</p>
              <p className="text-xs text-slate-500 font-medium">Interactive challenges with visual feedback</p>
            </div>
            <div className="bg-white/[0.03] border border-white/5 p-4 rounded-xl hover:bg-white/[0.05] transition-colors group">
              <p className="font-black text-green-300 text-sm uppercase tracking-widest mb-1 group-hover:text-green-200">Master</p>
              <p className="text-xs text-slate-500 font-medium">Progress through structured levels</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
