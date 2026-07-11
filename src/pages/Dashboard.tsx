import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { PlayCircle, X, ChevronRight, Check } from "lucide-react";

export default function Dashboard() {
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [onboardingStep, setOnboardingStep] = useState(0);

  useEffect(() => {
    const hasCompleted = localStorage.getItem("hims_onboarding_completed");
    if (!hasCompleted) {
      setShowOnboarding(true);
    }
  }, []);

  const completeOnboarding = () => {
    localStorage.setItem("hims_onboarding_completed", "true");
    setShowOnboarding(false);
  };

  const steps = [
    {
      title: "Welcome to HIMS System",
      desc: "Your all-in-one Smart Hospital Information Management System. Let's take a quick tour to get you set up and familiar with the core features.",
      video: true
    },
    {
      title: "1. Set Up Your Profile",
      desc: "Start by completing your profile in the top right corner. Ensure your contact details and role (Doctor, Admin, Patient) are correct."
    },
    {
      title: "2. Understanding the Dashboard",
      desc: "This dashboard gives you a real-time overview of Patient Admissions, Active Doctors, and Pharmacy stock levels at a glance."
    },
    {
      title: "3. Diagnostic AI & Analytics",
      desc: "Use the new Diagnostic AI tool from the sidebar to analyze patient data, and Advanced Reporting to track hospital performance."
    }
  ];

  return (
    <div className="space-y-6 relative">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Dashboard</h1>
        <button 
          onClick={() => setShowOnboarding(true)}
          className="text-sm font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1"
        >
          <PlayCircle className="w-4 h-4" /> Restart Tour
        </button>
      </div>
      
      <div className="grid gap-4 md:grid-cols-12 lg:grid-cols-12">
        <Card className="col-span-12 md:col-span-6 lg:col-span-4 border-t-4 border-t-blue-600 flex flex-col justify-between relative">
          {showOnboarding && onboardingStep === 2 && (
            <div className="absolute -top-12 left-0 bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-lg z-50">
              Real-time patient count
              <div className="absolute -bottom-1 left-4 w-2 h-2 bg-blue-600 transform rotate-45"></div>
            </div>
          )}
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-bold text-slate-400 uppercase tracking-widest">Patients</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline justify-between">
              <div className="text-3xl font-bold text-slate-900">124</div>
              <div className="text-sm font-bold text-emerald-600">+12%</div>
            </div>
            <p className="text-xs font-medium text-slate-500 mt-1">Current Admissions</p>
          </CardContent>
        </Card>
        
        <Card className="col-span-12 md:col-span-6 lg:col-span-4 border-t-4 border-t-emerald-500 flex flex-col justify-between relative">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-bold text-slate-400 uppercase tracking-widest">Doctors</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline justify-between">
              <div className="text-3xl font-bold text-slate-900">45</div>
              <div className="text-sm font-bold text-slate-500">Active</div>
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-12 md:col-span-12 lg:col-span-4 border-t-4 border-t-purple-500 flex flex-col justify-between">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-bold text-slate-400 uppercase tracking-widest">Pharmacy</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline justify-between">
              <div className="text-3xl font-bold text-slate-900">1,204</div>
              <div className="text-sm font-bold text-red-600">Low Stock: 12</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Onboarding Modal Overlay */}
      {showOnboarding && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center p-4 border-b border-slate-100">
              <div className="flex gap-1.5">
                {steps.map((_, i) => (
                  <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === onboardingStep ? 'w-6 bg-blue-600' : i < onboardingStep ? 'w-2 bg-blue-300' : 'w-2 bg-slate-200'}`} />
                ))}
              </div>
              <button onClick={completeOnboarding} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6">
              <h2 className="text-xl font-bold text-slate-900 mb-3">{steps[onboardingStep].title}</h2>
              <p className="text-slate-600 leading-relaxed text-sm mb-6">
                {steps[onboardingStep].desc}
              </p>
              
              {steps[onboardingStep].video && (
                <div className="w-full bg-slate-100 rounded-xl aspect-video flex items-center justify-center mb-6 relative overflow-hidden group cursor-pointer border border-slate-200">
                  <img src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800" alt="Hospital staff" className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-40 transition-opacity" />
                  <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform relative z-10">
                    <PlayCircle className="w-6 h-6 text-blue-600 ml-0.5" />
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black/70 text-white text-[10px] px-2 py-0.5 rounded font-medium">1:24</div>
                </div>
              )}

              <div className="flex justify-between items-center pt-2">
                <button 
                  onClick={completeOnboarding}
                  className="text-sm font-semibold text-slate-500 hover:text-slate-800"
                >
                  Skip Tour
                </button>
                <div className="flex gap-2">
                  {onboardingStep > 0 && (
                    <button 
                      onClick={() => setOnboardingStep(s => s - 1)}
                      className="px-4 py-2 text-sm font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                    >
                      Back
                    </button>
                  )}
                  {onboardingStep < steps.length - 1 ? (
                    <button 
                      onClick={() => setOnboardingStep(s => s + 1)}
                      className="px-4 py-2 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors flex items-center gap-1"
                    >
                      Next <ChevronRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button 
                      onClick={completeOnboarding}
                      className="px-4 py-2 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors flex items-center gap-1"
                    >
                      Get Started <Check className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
