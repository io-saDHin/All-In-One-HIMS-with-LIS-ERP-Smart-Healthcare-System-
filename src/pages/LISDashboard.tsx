import { useState } from "react";
import { Activity, TestTube, FileText, Bell, CheckCircle, Clock, Send, Monitor } from "lucide-react";

const TOP_INVESTIGATIONS = [
  { name: "ECG", count: 7 },
  { name: "USG TVS/Transvaginal (2D)", count: 4 },
  { name: "USG of Whole Abdomen", count: 3 },
  { name: "X-Ray Pelvis with thigh with leg A/P view", count: 3 },
  { name: "X-Ray Pelvis AP", count: 3 },
];

export default function LISDashboard() {
  const [notifications] = useState([
    { id: 1, text: "19 Samples Pending Collection", type: "warning" },
    { id: 2, text: "15 Results Pending Entry", type: "alert" },
  ]);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-purple-100 text-purple-700 rounded-xl">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Laboratory Information System (LIS)</h1>
            <p className="text-slate-500">Automated Pathology & Radiology Smart Solutions</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-500">IPD Samples Received</p>
            <p className="text-3xl font-bold text-emerald-600">13</p>
          </div>
          <div className="p-3 rounded-lg bg-emerald-100">
            <TestTube className="w-6 h-6 text-emerald-600" />
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-500">Pending Results</p>
            <p className="text-3xl font-bold text-orange-600">15</p>
          </div>
          <div className="p-3 rounded-lg bg-orange-100">
            <Clock className="w-6 h-6 text-orange-600" />
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-500">Reports Ready</p>
            <p className="text-3xl font-bold text-blue-600">42</p>
          </div>
          <div className="p-3 rounded-lg bg-blue-100">
            <FileText className="w-6 h-6 text-blue-600" />
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-500">SMS Delivered</p>
            <p className="text-3xl font-bold text-indigo-600">38</p>
          </div>
          <div className="p-3 rounded-lg bg-indigo-100">
            <Send className="w-6 h-6 text-indigo-600" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-purple-600" />
            Top Investigations Today
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="p-3 text-sm font-bold text-slate-600">Test Name</th>
                  <th className="p-3 text-sm font-bold text-slate-600 text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                {TOP_INVESTIGATIONS.map((item, i) => (
                  <tr key={i} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                    <td className="p-3 font-medium text-slate-800">{item.name}</td>
                    <td className="p-3 text-right font-bold text-slate-600">{item.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-orange-50 border border-orange-200 rounded-xl p-5 shadow-sm">
            <h2 className="text-lg font-bold text-orange-800 mb-4 flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Instant Sound Notifications
            </h2>
            <div className="space-y-3">
              {notifications.map(note => (
                <div key={note.id} className="flex items-center gap-3 p-3 bg-white rounded-lg border border-orange-100">
                  <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                  <span className="font-semibold text-slate-700">{note.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Monitor className="w-5 h-5 text-blue-600" />
              Machine Integration (Bidirectional)
            </h2>
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="font-bold text-slate-800">Hematology Analyzer X</p>
                  <p className="text-xs text-slate-500">Connected • Auto-uploading results</p>
                </div>
              </div>
              <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">Active</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
