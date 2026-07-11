import { useState } from "react";
import { Search, Printer, MoreVertical, X } from "lucide-react";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";

const SAMPLES = [
  { id: 1, date: "31-08-2023 11:21am", mrNo: "MR-3108230006", sampleId: "125633", dept: "Microbiology", status: "Sample Collected", test: "Urine R/E" },
  { id: 2, date: "31-08-2023 11:15am", mrNo: "MR-3108230005", sampleId: "125632", dept: "Microbiology", status: "Wait for Result", test: "Urine R/E" },
  { id: 3, date: "31-08-2023 11:03am", mrNo: "MR-3108230004", sampleId: "125631", dept: "Haematology", status: "Result Ready", test: "CBC" },
  { id: 4, date: "31-08-2023 10:55am", mrNo: "MR-3108230003", sampleId: "125630", dept: "Biochemistry", status: "Report Delivery", test: "Creatinine" },
  { id: 5, date: "31-08-2023 10:50am", mrNo: "MR-3108230002", sampleId: "125629", dept: "Immunology", status: "Sample Collected", test: "TSH" },
  { id: 6, date: "31-08-2023 10:45am", mrNo: "MR-3108230001", sampleId: "125628", dept: "Haematology", status: "Wait for Result", test: "Blood Group" },
];

export default function SampleCollection() {
  return (
    <div className="mx-auto w-full">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Sample Collection</h1>
        <div className="flex items-center gap-3">
          <Input placeholder="Enter MR Number" className="w-48 text-sm" />
          <Input placeholder="Enter Sample ID" className="w-48 text-sm" />
          <Button variant="outline" size="icon" className="text-red-500 border-red-200 bg-red-50 hover:bg-red-100 hover:text-red-600">
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 bg-slate-50">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-slate-500">Per page:</span>
            <select className="rounded-xl border border-slate-300 bg-white px-3 py-1 text-xs font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>25</option>
              <option>50</option>
              <option>100</option>
            </select>
          </div>
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
            <Input className="w-64 pl-9 h-9" placeholder="Search..." />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">S.L</th>
                <th className="px-4 py-3">MR Date & Time</th>
                <th className="px-4 py-3">MR Number</th>
                <th className="px-4 py-3">Sample ID</th>
                <th className="px-4 py-3">Test Dept.</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-center">Print</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {SAMPLES.map((sample, idx) => (
                <tr key={sample.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3">{idx + 1}</td>
                  <td className="px-4 py-3">{sample.date}</td>
                  <td className="px-4 py-3 font-medium text-blue-600">{sample.mrNo}</td>
                  <td className="px-4 py-3">{sample.sampleId}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-800">
                      {sample.dept}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center rounded px-2 py-1 text-xs font-medium
                      ${sample.status === 'Sample Collected' ? 'bg-amber-100 text-amber-800' : ''}
                      ${sample.status === 'Wait for Result' ? 'bg-blue-100 text-blue-800' : ''}
                      ${sample.status === 'Result Ready' ? 'bg-green-100 text-green-800' : ''}
                      ${sample.status === 'Report Delivery' ? 'bg-purple-100 text-purple-800' : ''}
                    `}>
                      {sample.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-blue-600">
                      <Printer className="h-4 w-4" />
                    </Button>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Button variant="outline" className="h-8 border-slate-200 bg-white text-xs font-medium shadow-sm hover:bg-slate-50">
                      Collect Sample
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="flex items-center justify-between border-t border-slate-200 bg-white px-4 py-3 text-xs text-slate-500">
          <div>Showing 1 to 6 of 6 entries</div>
          <div className="flex items-center gap-1">
            <Button variant="outline" size="sm" disabled className="h-8">Previous</Button>
            <Button variant="outline" size="sm" className="h-8 bg-blue-600 text-white hover:bg-blue-700">1</Button>
            <Button variant="outline" size="sm" disabled className="h-8">Next</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
