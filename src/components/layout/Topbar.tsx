import { Search, Activity, HeadphonesIcon, LogOut, User, Lock, FileText, Settings, Moon } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../ui/button";

export default function Topbar() {
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  return (
    <header className="flex h-16 items-center justify-between bg-white px-6 py-4 rounded-3xl shadow-sm border border-slate-200 mx-4 mt-4 mb-2">
      <div className="flex items-center gap-4">
        <button className="rounded-xl p-2 text-slate-500 hover:bg-slate-100">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
        </button>
      </div>

      <div className="flex items-center gap-4">
        <button className="text-slate-500 hover:text-slate-700">
          <Search className="h-5 w-5" />
        </button>
        <button className="text-slate-500 hover:text-slate-700">
          <Activity className="h-5 w-5" />
        </button>
        <button className="flex items-center gap-2 rounded-xl bg-orange-100 px-3 py-1.5 text-sm font-bold text-orange-700 hover:bg-orange-200">
          <HeadphonesIcon className="h-4 w-4" /> Support
        </button>

        <div className="relative">
          <button 
            onClick={() => setUserMenuOpen(!userMenuOpen)}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700 hover:bg-blue-200"
          >
            S
          </button>

          {userMenuOpen && (
            <div className="absolute right-0 mt-2 w-64 rounded-lg border border-slate-200 bg-white shadow-lg ring-1 ring-black ring-opacity-5 z-50">
              <div className="flex items-center p-4 border-b border-slate-100">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-lg font-bold text-blue-700">
                  S
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-slate-900">Sadhin Halder</p>
                  <p className="text-xs text-slate-500">rah.sadhin@gmail.com</p>
                </div>
              </div>
              
              <div className="p-2 border-b border-slate-100">
                <Link to="#" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-50">
                  <User className="h-4 w-4 text-slate-400" /> My Profile
                </Link>
                <Link to="#" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-50">
                  <Lock className="h-4 w-4 text-slate-400" /> Change Password
                </Link>
              </div>

              <div className="p-2 border-b border-slate-100">
                <p className="px-3 py-1 text-xs font-semibold text-slate-400 uppercase tracking-wider">Quick Actions</p>
                <Link to="/admission" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-50">
                  <FileText className="h-4 w-4 text-slate-400" /> Admission
                </Link>
                <Link to="#" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-50">
                  <Settings className="h-4 w-4 text-slate-400" /> POS
                </Link>
                <Link to="#" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-50">
                  <FileText className="h-4 w-4 text-slate-400" /> MR Create
                </Link>
                <Link to="#" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-50">
                  <Activity className="h-4 w-4 text-slate-400" /> OPD Service
                </Link>
              </div>

              <div className="p-2">
                <div className="flex items-center justify-between px-3 py-2 text-sm text-slate-700">
                  <div className="flex items-center gap-3">
                    <Moon className="h-4 w-4 text-slate-400" /> Dark Mode
                  </div>
                  <div className="relative inline-flex h-5 w-9 cursor-pointer items-center rounded-full bg-slate-200">
                    <span className="inline-block h-4 w-4 translate-x-1 rounded-full bg-white transition" />
                  </div>
                </div>
                <div className="mt-2">
                  <Button className="w-full bg-blue-600 text-white hover:bg-blue-700">Log out</Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
