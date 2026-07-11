import { useState } from "react";
import { FileEdit, CheckCircle, Save, PenTool, Search } from "lucide-react";

export default function ResultEntry() {
  const [selectedPatient, setSelectedPatient] = useState<number | null>(1);
  const [signaturePosition, setSignaturePosition] = useState("Right");
  
  const patients = [
    { id: 1, name: "SHAMSUL HAQUE", uhid: "1000244", test: "CBC", status: "Pending" },
    { id: 2, name: "Nur Mahmud", uhid: "1169", test: "Lipid Profile", status: "Auto-uploaded" },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-pink-100 text-pink-700 rounded-xl">
            <FileEdit className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Dynamic Result Entry</h1>
            <p className="text-slate-500">Pre-defined dynamic templates with e-signature management</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
          <div className="p-4 border-b border-slate-200 bg-slate-50">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search patient or ID..."
                className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-pink-500 outline-none"
              />
            </div>
          </div>
          <div className="divide-y divide-slate-100 h-[600px] overflow-y-auto">
            {patients.map(p => (
              <div 
                key={p.id} 
                onClick={() => setSelectedPatient(p.id)}
                className={`p-4 cursor-pointer hover:bg-slate-50 transition-colors ${selectedPatient === p.id ? 'bg-pink-50 border-l-4 border-pink-500' : ''}`}
              >
                <div className="flex justify-between items-start mb-1">
                  <p className="font-bold text-slate-800">{p.name}</p>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${p.status === 'Auto-uploaded' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                    {p.status}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mb-1">UHID: {p.uhid}</p>
                <p className="text-sm font-medium text-slate-700">{p.test}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold text-slate-800">Hematology - CBC Template</h2>
              <button className="flex items-center gap-2 px-4 py-2 bg-pink-600 text-white font-bold rounded-lg hover:bg-pink-700 transition-colors">
                <Save className="w-4 h-4" /> Save Result
              </button>
            </div>
            
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <th className="p-3 text-sm font-bold text-slate-600">Test/Parameter</th>
                    <th className="p-3 text-sm font-bold text-slate-600">Result</th>
                    <th className="p-3 text-sm font-bold text-slate-600">Unit</th>
                    <th className="p-3 text-sm font-bold text-slate-600">Reference Value</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-slate-100">
                    <td className="p-3 font-medium text-slate-800">Hemoglobin</td>
                    <td className="p-3"><input type="text" defaultValue="13.5" className="w-20 px-2 py-1 border border-slate-300 rounded outline-none focus:border-pink-500" /></td>
                    <td className="p-3 text-sm text-slate-600">g/dL</td>
                    <td className="p-3 text-xs text-slate-500">Male: 13.0-17.0<br/>Female: 11.5-16.0</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="p-3 font-medium text-slate-800">HCT</td>
                    <td className="p-3"><input type="text" defaultValue="42" className="w-20 px-2 py-1 border border-slate-300 rounded outline-none focus:border-pink-500" /></td>
                    <td className="p-3 text-sm text-slate-600">%</td>
                    <td className="p-3 text-xs text-slate-500">Male: 40.0-54.0<br/>Female: 37.0-47.0</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="p-3 font-medium text-slate-800">MCV</td>
                    <td className="p-3"><input type="text" defaultValue="85" className="w-20 px-2 py-1 border border-slate-300 rounded outline-none focus:border-pink-500" /></td>
                    <td className="p-3 text-sm text-slate-600">fL</td>
                    <td className="p-3 text-xs text-slate-500">80.0-100.0</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="bg-slate-50 p-5 rounded-xl border border-slate-200">
              <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                <PenTool className="w-4 h-4 text-slate-500" /> E-Signature Management
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Select Doctor/Technologist</label>
                  <select className="w-full p-2 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-pink-500 text-sm">
                    <option>Dr. Demo Sheikh (Pathologist)</option>
                    <option>Prof. Dr. Nazibun Nahar</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Signature Position</label>
                  <div className="flex bg-white border border-slate-300 rounded-lg overflow-hidden">
                    {['Left', 'Center', 'Right'].map(pos => (
                      <button 
                        key={pos}
                        onClick={() => setSignaturePosition(pos)}
                        className={`flex-1 py-2 text-sm font-medium ${signaturePosition === pos ? 'bg-pink-100 text-pink-700' : 'text-slate-600 hover:bg-slate-50'}`}
                      >
                        {pos}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
