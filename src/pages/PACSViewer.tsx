import { Monitor, HardDrive, Share2, Printer } from "lucide-react";

export default function PACSViewer() {
  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-900 text-white rounded-xl">
            <Monitor className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Cloud PACS & Teleradiology</h1>
            <p className="text-slate-500">Picture Archiving and Communication System</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-white border border-slate-300 text-slate-700 font-bold rounded-xl hover:bg-slate-50 flex items-center gap-2">
            <Share2 className="w-4 h-4" /> Share Study
          </button>
          <button className="px-4 py-2 bg-blue-900 text-white font-bold rounded-xl hover:bg-blue-800 flex items-center gap-2">
            <HardDrive className="w-4 h-4" /> Import DICOM
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-4 h-[600px] flex flex-col">
            <h2 className="font-bold text-slate-800 mb-4 text-sm uppercase tracking-wider">Worklist</h2>
            <div className="flex-1 overflow-y-auto space-y-2 pr-2">
              {[
                { name: "Rafiqul Islam", mod: "MRI Brain", date: "Today, 10:30 AM", status: "Unread" },
                { name: "Karim Uddin", mod: "CT Chest", date: "Today, 09:15 AM", status: "Read" },
                { name: "Salma Begum", mod: "X-Ray Pelvis", date: "Yesterday", status: "Read" },
              ].map((study, i) => (
                <div key={i} className={`p-3 rounded-lg border cursor-pointer transition-colors ${i === 0 ? 'bg-blue-50 border-blue-200' : 'bg-white border-slate-200 hover:bg-slate-50'}`}>
                  <p className="font-bold text-slate-900 text-sm">{study.name}</p>
                  <p className="text-xs font-medium text-blue-700 my-1">{study.mod}</p>
                  <div className="flex justify-between items-center text-[10px] text-slate-500 font-medium">
                    <span>{study.date}</span>
                    <span className={`px-1.5 py-0.5 rounded ${study.status === 'Unread' ? 'bg-orange-100 text-orange-700' : 'bg-emerald-100 text-emerald-700'}`}>{study.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-3">
          <div className="bg-black rounded-xl shadow-lg h-[600px] flex flex-col overflow-hidden relative">
            <div className="bg-slate-900 text-slate-300 p-2 flex justify-between items-center text-xs font-medium">
              <div className="flex gap-4">
                <span>Patient: Rafiqul Islam</span>
                <span>ID: 1004582</span>
                <span>Study: MRI Brain w/o Contrast</span>
              </div>
              <div className="flex gap-3">
                <button className="hover:text-white transition-colors">W/L: 1500/400</button>
                <button className="hover:text-white transition-colors">Zoom: 100%</button>
              </div>
            </div>
            
            <div className="flex-1 flex items-center justify-center p-4 relative">
              {/* Simulated DICOM Viewer */}
              <div className="w-full max-w-md aspect-square rounded border border-slate-800 overflow-hidden relative group">
                <img 
                  src="https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=800" 
                  alt="MRI Brain" 
                  className="w-full h-full object-cover filter grayscale contrast-125"
                />
                
                {/* Overlay Metadata */}
                <div className="absolute top-2 left-2 text-[10px] text-emerald-400 font-mono space-y-0.5">
                  <p>RAH HOSPITAL</p>
                  <p>02-Nov-2025</p>
                  <p>10:32:15 AM</p>
                </div>
                <div className="absolute bottom-2 right-2 text-[10px] text-emerald-400 font-mono text-right space-y-0.5">
                  <p>Se: 3 / Im: 14</p>
                  <p>T1 Axial</p>
                  <p>TR: 500 / TE: 15</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 p-3 flex justify-center gap-2">
              {['Layout', 'Window', 'Pan', 'Zoom', 'Measure', 'Annotate'].map((tool) => (
                <button key={tool} className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium rounded transition-colors">
                  {tool}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
