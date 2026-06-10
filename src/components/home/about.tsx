import { Target, Users, Map } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 bg-white dark:bg-[#191919] overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="relative">
          <div className="text-center mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F7F7F5] dark:bg-[#252525] border border-[#EAEAEA] dark:border-[#2F2F2F]">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#787774] dark:text-[#919191]">Our Mission</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#2F3437] dark:text-white tracking-tight">
              Empowering Clarity in Careers
            </h2>
            <p className="max-w-2xl text-lg text-[#787774] dark:text-[#919191] mx-auto leading-relaxed">
              PlacementRoadmap was born out of a simple observation: talent is everywhere, but direction is often missing. We bridge that gap with data-driven precision.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <div className="space-y-6">
              <div className="bg-[#F7F7F5] dark:bg-[#252525] p-10 rounded-[32px] border border-[#EAEAEA] dark:border-[#2F2F2F] shadow-sm hover:shadow-md transition-all duration-300">
                <div className="w-10 h-10 bg-white dark:bg-[#191919] rounded-xl flex items-center justify-center mb-6 border border-[#EAEAEA] dark:border-[#2F2F2F]">
                  <Target className="w-5 h-5 text-[#2F3437] dark:text-white" />
                </div>
                <h3 className="text-xl font-bold text-[#2F3437] dark:text-white mb-3">Personalized Guidance</h3>
                <p className="text-[#787774] dark:text-[#919191] leading-relaxed text-sm">
                  To democratize high-quality career guidance. We use advanced algorithms to synthesize vast amounts of interview data and skill benchmarks into actionable, day-by-day plans.
                </p>
              </div>
              <div className="bg-white dark:bg-[#191919] p-10 rounded-[32px] border border-[#EAEAEA] dark:border-[#2F2F2F] shadow-sm hover:shadow-md transition-all duration-300">
                <div className="w-10 h-10 bg-[#F7F7F5] dark:bg-[#252525] rounded-xl flex items-center justify-center mb-6 border border-[#EAEAEA] dark:border-[#2F2F2F]">
                  <Users className="w-5 h-5 text-[#2F3437] dark:text-white" />
                </div>
                <h3 className="text-xl font-bold text-[#2F3437] dark:text-white mb-3">Why Us?</h3>
                <p className="text-[#787774] dark:text-[#919191] leading-relaxed text-sm">
                  Generic advice doesn&apos;t work in 2026. Whether you&apos;re aiming for FAANG or a high-growth startup, your preparation needs to be as unique as your goals.
                </p>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute -inset-8 bg-[#F7F7F5] dark:bg-[#252525] rounded-full blur-3xl -z-10 opacity-50 group-hover:opacity-100 transition-opacity"></div>
              <div className="bg-white dark:bg-[#191919] p-3 rounded-[40px] shadow-2xl border border-[#EAEAEA] dark:border-[#2F2F2F] transform rotate-1 group-hover:rotate-0 transition-transform duration-700">
                <div className="bg-[#2F3437] dark:bg-white aspect-square rounded-[32px] flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 opacity-10">
                     <Map size={240} className="text-white dark:text-black transform -translate-x-1/4 translate-y-1/4" />
                  </div>
                  <div className="text-center p-8 relative z-10">
                    <p className="text-white dark:text-[#191919] text-6xl font-black tracking-tighter">10k+</p>
                    <p className="text-[#919191] dark:text-[#787774] text-xs font-bold uppercase tracking-[0.3em] mt-2">Roadmaps Built</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
