import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from "recharts";
import { Download, Filter, TrendingUp, Clock, Users, DollarSign } from "lucide-react";
import { jsPDF } from "jspdf";

const DATA_WAIT_TIMES = [
  { name: 'Mon', outpatient: 45, emergency: 12 },
  { name: 'Tue', outpatient: 52, emergency: 15 },
  { name: 'Wed', outpatient: 38, emergency: 10 },
  { name: 'Thu', outpatient: 60, emergency: 18 },
  { name: 'Fri', outpatient: 48, emergency: 14 },
  { name: 'Sat', outpatient: 25, emergency: 22 },
  { name: 'Sun', outpatient: 15, emergency: 20 },
];

const DATA_REVENUE = [
  { month: 'Jan', pharmacy: 4000, diagnostic: 2400, indoor: 2400 },
  { month: 'Feb', pharmacy: 3000, diagnostic: 1398, indoor: 2210 },
  { month: 'Mar', pharmacy: 2000, diagnostic: 9800, indoor: 2290 },
  { month: 'Apr', pharmacy: 2780, diagnostic: 3908, indoor: 2000 },
  { month: 'May', pharmacy: 1890, diagnostic: 4800, indoor: 2181 },
  { month: 'Jun', pharmacy: 2390, diagnostic: 3800, indoor: 2500 },
];

export default function Reporting() {
  const [reportType, setReportType] = useState('wait_times');

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(20);
    doc.text("HIMS Analytical Report", 20, 20);
    doc.setFontSize(12);
    doc.text(`Report Type: ${reportType.toUpperCase()}`, 20, 30);
    doc.text("Generated on: " + new Date().toLocaleDateString(), 20, 40);
    doc.text("Data charts are excluded in this text export simulation.", 20, 50);
    doc.save("hims_report.pdf");
  };

  const exportCSV = () => {
    let csv = "data:text/csv;charset=utf-8,";
    csv += "Day,Outpatient,Emergency\n";
    DATA_WAIT_TIMES.forEach(row => {
      csv += `${row.name},${row.outpatient},${row.emergency}\n`;
    });
    const encodedUri = encodeURI(csv);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "wait_times.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Advanced Analytics</h1>
          <p className="text-slate-500">Monitor hospital performance, wait times, and financial health.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={exportCSV} className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 text-slate-700 font-bold rounded-lg hover:bg-slate-50">
            <Download className="w-4 h-4" /> CSV
          </button>
          <button onClick={exportPDF} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 shadow-sm">
            <Download className="w-4 h-4" /> PDF Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Avg Wait Time", value: "32 mins", icon: Clock, color: "text-orange-600", bg: "bg-orange-100" },
          { label: "No-Show Rate", value: "8.5%", icon: Users, color: "text-red-600", bg: "bg-red-100" },
          { label: "Lab Turnaround", value: "4.2 hrs", icon: TrendingUp, color: "text-blue-600", bg: "bg-blue-100" },
          { label: "Monthly Rev", value: "$424k", icon: DollarSign, color: "text-emerald-600", bg: "bg-emerald-100" }
        ].map((stat, i) => (
          <div key={i} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className={`p-3 rounded-lg ${stat.bg}`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500">{stat.label}</p>
              <p className="text-xl font-bold text-slate-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-slate-800">Patient Wait Times (Mins)</h2>
            <button className="text-slate-400 hover:text-blue-600"><Filter className="w-4 h-4" /></button>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DATA_WAIT_TIMES}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <Tooltip cursor={{fill: '#f1f5f9'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                <Legend />
                <Bar dataKey="outpatient" name="Outpatient" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="emergency" name="Emergency" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-slate-800">Revenue Streams ($)</h2>
            <button className="text-slate-400 hover:text-blue-600"><Filter className="w-4 h-4" /></button>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={DATA_REVENUE}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                <Legend />
                <Line type="monotone" dataKey="pharmacy" name="Pharmacy" stroke="#10b981" strokeWidth={3} dot={{r: 4, strokeWidth: 2}} />
                <Line type="monotone" dataKey="diagnostic" name="Diagnostic" stroke="#f59e0b" strokeWidth={3} dot={{r: 4, strokeWidth: 2}} />
                <Line type="monotone" dataKey="indoor" name="Indoor" stroke="#8b5cf6" strokeWidth={3} dot={{r: 4, strokeWidth: 2}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
