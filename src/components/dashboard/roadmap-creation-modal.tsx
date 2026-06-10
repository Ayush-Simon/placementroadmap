"use client";

import { useState, useEffect } from "react";
import { 
  X, 
  ChevronRight, 
  Sparkles, 
  GraduationCap, 
  Clock, 
  Building2,
  Code,
  Cpu,
  Database,
  Globe,
  Smartphone,
  ShieldCheck,
  BarChart,
  Layout,
  Lock,
  Cloud,
  Bitcoin,
  Search,
  Target,
  ArrowRight,
  Map,
  Loader2
} from "lucide-react";
import { useRouter } from "next/navigation";

const CAREER_OPTIONS = [
  { id: "frontend", label: "Frontend Developer", icon: Globe },
  { id: "backend", label: "Backend Developer", icon: Database },
  { id: "fullstack", label: "Full Stack Developer", icon: Code },
  { id: "ai-ml", label: "AI / ML Engineer", icon: Cpu },
  { id: "data-science", label: "Data Scientist", icon: BarChart },
  { id: "mobile", label: "Mobile App Developer", icon: Smartphone },
  { id: "devops", label: "DevOps Engineer", icon: ShieldCheck },
  { id: "data-engineer", label: "Data Engineer", icon: Database },
  { id: "product-manager", label: "Product Manager", icon: Target },
  { id: "ui-ux", label: "UI/UX Designer", icon: Layout },
  { id: "cybersecurity", label: "Cybersecurity Analyst", icon: Lock },
  { id: "cloud", label: "Cloud Architect", icon: Cloud },
  { id: "blockchain", label: "Blockchain Developer", icon: Bitcoin },
];

const GET_FOCUS_OPTIONS = (role: string) => {
  const normalizedRole = role.toLowerCase();
  
  if (normalizedRole.includes("frontend") || normalizedRole.includes("ui/ux") || normalizedRole.includes("mobile")) {
    return [
      { value: "Heavy UI & Interaction Design", label: "Heavy UI & Interaction Design" },
      { value: "Advanced State Management & Performance", label: "Advanced State Management & Performance" },
      { value: "Balanced (Design + Code)", label: "Balanced (Design + Code)" },
      { value: "Heavy Framework Mastery (React/Flutter)", label: "Heavy Framework Mastery (React/Flutter)" }
    ];
  }

  if (normalizedRole.includes("backend") || normalizedRole.includes("data engineer") || normalizedRole.includes("cloud")) {
    return [
      { value: "System Design & Scalability", label: "System Design & Scalability" },
      { value: "Database Architecture & Optimization", label: "Database Architecture & Optimization" },
      { value: "API Design & Security", label: "API Design & Security" },
      { value: "Heavy DSA & Low Level Design", label: "Heavy DSA & Low Level Design" }
    ];
  }

  if (normalizedRole.includes("ai") || normalizedRole.includes("ml") || normalizedRole.includes("data scientist")) {
    return [
      { value: "Math & Statistical Foundation", label: "Math & Statistical Foundation" },
      { value: "Model Architecture & Training", label: "Model Architecture & Training" },
      { value: "Data Engineering Pipelines", label: "Data Engineering Pipelines" },
      { value: "Production ML (MLOps)", label: "Production ML (MLOps)" }
    ];
  }

  return [
    { value: "Heavy DSA & Problem Solving", label: "Heavy DSA & Problem Solving" },
    { value: "Heavy Development & Projects", label: "Heavy Development & Projects" },
    { value: "Balanced (50/50)", label: "Balanced (50/50)" },
    { value: "Interview Specific Prep", label: "Interview Specific Prep" }
  ];
};

export default function RoadmapCreationModal({ 
  isOpen, 
  onClose,
  initialRole = ""
}: { 
  isOpen: boolean, 
  onClose: () => void,
  initialRole?: string
}) {
  const router = useRouter();
  const [step, setStep] = useState(initialRole ? 2 : 1);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [companies, setCompanies] = useState<string[]>([]);
  const [loadingCompanies, setLoadingCompanies] = useState(false);
  const [formData, setFormData] = useState({
    careerRole: initialRole,
    customRole: "",
    skillLevel: "Absolute Beginner",
    studyHours: "10",
    targetCompany: "",
    timeline: "Standard (3 - 6 Months)",
    prepFocus: "Balanced (50/50)",
    resourcePreference: "Mixed (Free + Paid)"
  });

  // Fetch companies when role is selected
  useEffect(() => {
    if (formData.careerRole && isOpen) {
      setLoadingCompanies(true);
      fetch(`/api/trending-companies?role=${encodeURIComponent(formData.careerRole)}`)
        .then(res => res.json())
        .then(data => {
          if (data.companies) {
            setCompanies(data.companies);
            if (data.companies.length > 0 && !formData.targetCompany) {
              setFormData(prev => ({ ...prev, targetCompany: data.companies[0] }));
            }
          }
        })
        .finally(() => setLoadingCompanies(false));
    }
  }, [formData.careerRole, isOpen]);

  // Reset state when modal opens with a new initialRole
  useEffect(() => {
    if (isOpen) {
      setFormData(prev => ({ 
        ...prev, 
        careerRole: initialRole,
        prepFocus: GET_FOCUS_OPTIONS(initialRole)[0]?.value || "Balanced (50/50)"
      }));
      setStep(initialRole ? 2 : 1);
    }
  }, [isOpen, initialRole]);

  if (!isOpen) return null;

  const filteredOptions = CAREER_OPTIONS.filter(option => 
    option.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCareerSelect = (role: string) => {
    setFormData({ 
      ...formData, 
      careerRole: role, 
      customRole: "",
      prepFocus: GET_FOCUS_OPTIONS(role)[0]?.value 
    });
    setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const params = new URLSearchParams({
      targetRole: formData.careerRole,
      skillLevel: formData.skillLevel,
      studyHours: formData.studyHours,
      dreamCompany: formData.targetCompany,
      timeline: formData.timeline,
      prepFocus: formData.prepFocus,
      resourcePreference: formData.resourcePreference
    });

    router.push(`/generate-roadmap?${params.toString()}`);
  };

  const focusOptions = GET_FOCUS_OPTIONS(formData.careerRole);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className={`relative w-full ${step === 2 ? 'max-w-4xl' : 'max-w-2xl'} bg-white dark:bg-[#191919] rounded-lg border border-[#EAEAEA] dark:border-[#2F2F2F] shadow-xl overflow-hidden animate-in zoom-in-95 max-h-[90vh] flex flex-col transition-all duration-200`}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#EAEAEA] dark:border-[#2F2F2F] shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#2F3437] dark:bg-white rounded flex items-center justify-center">
              <Map className="w-4 h-4 text-white dark:text-[#191919]" />
            </div>
            <h2 className="text-lg font-bold text-[#2F3437] dark:text-white tracking-tight">
              {step === 1 ? "Choose Your Path" : "Configure Your Journey"}
            </h2>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 text-[#787774] hover:bg-[#F7F7F5] dark:hover:bg-[#252525] rounded-md transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1">
          {step === 1 ? (
            <div className="space-y-6">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#787774]" />
                <input
                  type="text"
                  placeholder="Search roles..."
                  className="w-full pl-10 pr-4 py-2 bg-white dark:bg-[#191919] border border-[#EAEAEA] dark:border-[#2F2F2F] rounded-md focus:outline-none focus:border-[#2F3437] dark:focus:border-white transition-colors text-sm"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {/* Options Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {filteredOptions.length > 0 ? (
                  filteredOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => handleCareerSelect(option.label)}
                      className="flex items-center gap-3 p-3 text-left border border-[#EAEAEA] dark:border-[#2F2F2F] rounded-md hover:bg-[#F7F7F5] dark:hover:bg-[#252525] transition-colors group"
                    >
                      <div className="w-8 h-8 rounded bg-[#F7F7F5] dark:bg-[#252525] flex items-center justify-center group-hover:bg-white dark:group-hover:bg-[#191919] transition-colors">
                        <option.icon className="w-4 h-4 text-[#2F3437] dark:text-white" />
                      </div>
                      <span className="text-sm font-medium text-[#2F3437] dark:text-white">{option.label}</span>
                    </button>
                  ))
                ) : (
                  <div className="col-span-full py-12 text-center text-sm text-[#787774]">
                    No roles found matching "{searchQuery}"
                  </div>
                )}
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Side */}
                <div className="space-y-6">
                  <div className="p-4 bg-[#F7F7F5] dark:bg-[#252525] rounded-md border border-[#EAEAEA] dark:border-[#2F2F2F]">
                    <span className="text-[10px] font-bold text-[#787774] dark:text-[#919191] uppercase tracking-wider">Targeting</span>
                    <div className="flex items-center justify-between mt-1">
                      <p className="text-lg font-bold text-[#2F3437] dark:text-white">{formData.careerRole}</p>
                      <button 
                        type="button" 
                        onClick={() => setStep(1)}
                        className="text-xs font-bold text-[#787774] hover:text-[#2F3437] dark:hover:text-white transition-colors underline underline-offset-2"
                      >
                        Change
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-[#787774] dark:text-[#919191] uppercase tracking-wider">Skill Level</label>
                      <select 
                        className="w-full px-3 py-2 bg-white dark:bg-[#191919] border border-[#EAEAEA] dark:border-[#2F2F2F] rounded-md text-sm text-[#2F3437] dark:text-white focus:outline-none focus:border-[#2F3437] transition-colors appearance-none"
                        value={formData.skillLevel}
                        onChange={(e) => setFormData({ ...formData, skillLevel: e.target.value })}
                      >
                        <option value="Absolute Beginner">Beginner</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-[#787774] dark:text-[#919191] uppercase tracking-wider">Timeline</label>
                      <select 
                        className="w-full px-3 py-2 bg-white dark:bg-[#191919] border border-[#EAEAEA] dark:border-[#2F2F2F] rounded-md text-sm text-[#2F3437] dark:text-white focus:outline-none focus:border-[#2F3437] transition-colors appearance-none"
                        value={formData.timeline}
                        onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                      >
                        <option value="Crash Course (< 1 Month)">Crash Course</option>
                        <option value="Standard (3 - 6 Months)">Standard</option>
                        <option value="Long Term (6+ Months)">Long Term</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-[#787774] dark:text-[#919191] uppercase tracking-wider">Target Company</label>
                      {loadingCompanies && <Loader2 className="w-3 h-3 animate-spin text-[#787774]" />}
                    </div>
                    <div className="flex flex-wrap gap-2 max-h-[150px] overflow-y-auto p-1 pr-2 custom-scrollbar">
                      {companies.map(company => (
                        <button
                          key={company}
                          type="button"
                          onClick={() => setFormData({ ...formData, targetCompany: company })}
                          className={`px-3 py-1.5 rounded-full text-[11px] font-bold border transition-all ${
                            formData.targetCompany === company
                              ? 'bg-[#2F3437] dark:bg-white text-white dark:text-[#191919] border-[#2F3437] dark:border-white shadow-sm'
                              : 'bg-white dark:bg-[#191919] border-[#EAEAEA] dark:border-[#2F2F2F] text-[#2F3437] dark:text-[#919191] hover:border-[#2F3437] dark:hover:border-white'
                          }`}
                        >
                          {company}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, targetCompany: "Other" })}
                        className={`px-3 py-1.5 rounded-full text-[11px] font-bold border transition-all ${
                          formData.targetCompany === "Other"
                            ? 'bg-[#2F3437] dark:bg-white text-white dark:text-[#191919] border-[#2F3437] dark:border-white shadow-sm'
                            : 'bg-white dark:bg-[#191919] border-[#EAEAEA] dark:border-[#2F2F2F] text-[#2F3437] dark:text-[#919191] hover:border-[#2F3437] dark:hover:border-white'
                        }`}
                      >
                        Other
                      </button>
                    </div>
                  </div>
                </div>

                {/* Right Side */}
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-[#787774] dark:text-[#919191] uppercase tracking-wider">Preparation Focus</label>
                    <div className="space-y-2">
                      {focusOptions.map((option) => (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => setFormData({ ...formData, prepFocus: option.value })}
                          className={`w-full flex items-center gap-3 p-3 rounded-md border text-left transition-colors ${
                            formData.prepFocus === option.value 
                            ? 'bg-[#F7F7F5] dark:bg-[#252525] border-[#2F3437] dark:border-white' 
                            : 'bg-white dark:bg-[#191919] border-[#EAEAEA] dark:border-[#2F2F2F] hover:bg-[#F7F7F5] dark:hover:bg-[#252525]'
                          }`}
                        >
                          <div className={`w-3 h-3 rounded-full border ${
                            formData.prepFocus === option.value ? 'bg-[#2F3437] dark:bg-white border-[#2F3437] dark:border-white' : 'border-[#EAEAEA] dark:border-[#2F2F2F]'
                          }`} />
                          <span className="text-xs font-medium text-[#2F3437] dark:text-white">{option.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <label className="text-xs font-bold text-[#787774] dark:text-[#919191] uppercase tracking-wider">Hours / Week</label>
                      <span className="text-sm font-bold text-[#2F3437] dark:text-white">{formData.studyHours}h</span>
                    </div>
                    <input 
                      type="range"
                      min="5"
                      max="80"
                      step="5"
                      className="w-full h-1 bg-[#EAEAEA] dark:bg-[#2F2F2F] rounded-full appearance-none cursor-pointer accent-[#2F3437] dark:accent-white"
                      value={formData.studyHours}
                      onChange={(e) => setFormData({ ...formData, studyHours: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-[#787774] dark:text-[#919191] uppercase tracking-wider">Resource Preference</label>
                    <select 
                      className="w-full px-3 py-2 bg-white dark:bg-[#191919] border border-[#EAEAEA] dark:border-[#2F2F2F] rounded-md text-sm text-[#2F3437] dark:text-white focus:outline-none focus:border-[#2F3437] transition-colors appearance-none"
                      value={formData.resourcePreference}
                      onChange={(e) => setFormData({ ...formData, resourcePreference: e.target.value })}
                    >
                      <option value="Free Only">Free Only</option>
                      <option value="Paid Only">Paid Only</option>
                      <option value="Mixed (Free + Paid)">Mixed (Free + Paid)</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-6 border-t border-[#EAEAEA] dark:border-[#2F2F2F]">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-4 py-2 text-sm font-medium text-[#787774] hover:bg-[#F7F7F5] dark:hover:bg-[#252525] rounded-md transition-colors"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 py-2 bg-[#2F3437] dark:bg-white text-white dark:text-[#191919] rounded-md font-bold hover:opacity-90 disabled:opacity-50 transition-opacity flex items-center justify-center gap-2"
                >
                  {loading ? (
                    "Generating..."
                  ) : (
                    <>
                      <Sparkles size={16} />
                      Generate Roadmap
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
