import { useState } from "react";
import { Send, FileText, Smartphone, CheckCircle, Clock } from "lucide-react";

export default function ReportDelivery() {
  const deliveries = [
    { id: 1, patient: "Sharif Ahmed", uhid: "1000244", invoice: "24159", status: "Ready", smsStatus: "Sent", type: "Hematology" },
    { id: 2, patient: "Kamrul Hasan", uhid: "1000245", invoice: "24160", status: "Delivered", smsStatus: "Sent", type: "Biochemistry" },
    { id: 3, patient: "Rafiqul Islam", uhid: "1000246", invoice: "24161", status: "Pending", smsStatus: "Pending", type: "X-Ray" },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-emerald-100 text-emerald-700 rounded-xl">
            <Send className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Smart Report Delivery</h1>
            <p className="text-slate-500">Auto SMS notification and online portal access</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-emerald-100 font-medium mb-1">Auto SMS Delivered</p>
              <h2 className="text-4xl font-bold">1,245</h2>
            </div>
            <div className="p-3 bg-white/20 rounded-xl">
              <Smartphone className="w-6 h-6" />
            </div>
          </div>
          <p className="text-sm text-emerald-100">Patients notified instantly upon report generation.</p>
        </div>
        
        <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-blue-100 font-medium mb-1">Online Downloads</p>
              <h2 className="text-4xl font-bold">856</h2>
            </div>
            <div className="p-3 bg-white/20 rounded-xl">
              <FileText className="w-6 h-6" />
            </div>
          </div>
          <p className="text-sm text-blue-100">Reports downloaded via patient portal.</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-3 text-sm uppercase tracking-wider">SMS Template Preview</h3>
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-sm text-slate-700 font-mono">
            Dear <span className="text-emerald-600">[Patient Name]</span>, your <span className="text-emerald-600">[Department]</span> Report (Patient ID - <span className="text-emerald-600">[UHID]</span>) is ready. Please collect it. Receipt No: <span className="text-emerald-600">[Invoice]</span>. - ADHHospital
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
          <h2 className="font-bold text-slate-800">Recent Deliveries</h2>
          <button className="text-sm font-bold text-blue-600 hover:text-blue-800">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/50">
                <th className="p-4 text-sm font-bold text-slate-600">Patient</th>
                <th className="p-4 text-sm font-bold text-slate-600">Invoice No</th>
                <th className="p-4 text-sm font-bold text-slate-600">Department</th>
                <th className="p-4 text-sm font-bold text-slate-600">Report Status</th>
                <th className="p-4 text-sm font-bold text-slate-600">SMS Status</th>
                <th className="p-4 text-sm font-bold text-slate-600 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {deliveries.map(item => (
                <tr key={item.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="p-4">
                    <p className="font-bold text-slate-900">{item.patient}</p>
                    <p className="text-xs text-slate-500">UHID: {item.uhid}</p>
                  </td>
                  <td className="p-4 font-mono text-sm text-slate-600">{item.invoice}</td>
                  <td className="p-4 font-medium text-slate-700">{item.type}</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
                      item.status === 'Ready' ? 'bg-blue-100 text-blue-700' :
                      item.status === 'Delivered' ? 'bg-emerald-100 text-emerald-700' : 'bg-orange-100 text-orange-700'
                    }`}>
                      {item.status === 'Delivered' ? <CheckCircle className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                      {item.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
                      item.smsStatus === 'Sent' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {item.smsStatus}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg transition-colors">
                      Resend SMS
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
