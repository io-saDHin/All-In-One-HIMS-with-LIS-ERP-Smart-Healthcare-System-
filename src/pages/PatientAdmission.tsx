import { useState } from "react";
import { ChevronUp, ChevronDown, RotateCcw } from "lucide-react";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";

function Section({ title, children, defaultOpen = true }: { title: string, children: React.ReactNode, defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  
  return (
    <div className="mb-6 rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-sm">
      <button 
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between bg-slate-50 px-5 py-4 text-left font-bold text-slate-700"
      >
        <span>{title}</span>
        {open ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
      </button>
      {open && <div className="p-4">{children}</div>}
    </div>
  );
}

export default function PatientAdmission() {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Patient Admission</h1>
        <div className="flex items-center gap-3">
          <select className="h-10 rounded-xl border border-slate-300 px-3 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500">
            <option>Select Counter</option>
            <option>Counter 1</option>
          </select>
          <Input placeholder="Enter Ticket No..." className="w-40" />
          <Input placeholder="Enter Patient ID..." className="w-40" />
          <Button variant="outline" size="icon" className="shrink-0 text-red-500 hover:text-red-600 hover:bg-red-50">
            <RotateCcw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="space-y-6 pb-20">
        <Section title="Basic Admission Information">
          <div className="grid gap-4 md:grid-cols-4">
            <div className="col-span-1 md:col-span-1 space-y-1">
              <label className="text-sm font-medium text-slate-700">Name <span className="text-red-500">*</span></label>
              <Input placeholder="Enter Name" />
            </div>
            <div className="col-span-1 md:col-span-1 space-y-1">
              <label className="text-sm font-medium text-slate-700">Phone <span className="text-red-500">*</span></label>
              <Input placeholder="Enter Phone No" />
            </div>
            <div className="col-span-1 md:col-span-1 space-y-1">
              <label className="text-sm font-medium text-slate-700">Age <span className="text-red-500">*</span> <span className="text-slate-400 text-xs">(Y/M/D)</span></label>
              <div className="flex gap-2">
                <Input placeholder="Year" />
                <Input placeholder="Month" />
                <Input placeholder="Day" />
              </div>
            </div>
            <div className="col-span-1 md:col-span-1 space-y-1">
              <label className="text-sm font-medium text-slate-700">DOB <span className="text-red-500">*</span></label>
              <Input type="date" />
            </div>

            <div className="col-span-1 md:col-span-1 space-y-1">
              <label className="text-sm font-medium text-slate-700">Gender <span className="text-red-500">*</span></label>
              <select className="flex h-10 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
                <option>Select...</option>
                <option>Male</option>
                <option>Female</option>
              </select>
            </div>
            <div className="col-span-1 md:col-span-1 space-y-1">
              <label className="text-sm font-medium text-slate-700">Reference Doctor</label>
              <Input placeholder="Search Doctor..." />
            </div>
            <div className="col-span-1 md:col-span-1 space-y-1">
              <label className="text-sm font-medium text-slate-700">Supervisor Doctor <span className="text-red-500">*</span></label>
              <Input placeholder="Search Doctor..." />
            </div>
            <div className="col-span-1 md:col-span-1 space-y-1">
              <label className="text-sm font-medium text-slate-700">Bed No. <span className="text-red-500">*</span></label>
              <Input placeholder="Select Bed" />
            </div>

            <div className="col-span-1 md:col-span-2 space-y-1">
              <label className="text-sm font-medium text-slate-700">Admission Reason</label>
              <Input placeholder="Enter Admission Reason" />
            </div>
            <div className="col-span-1 md:col-span-2 space-y-1">
              <label className="text-sm font-medium text-slate-700">Admission Fee <span className="text-red-500">*</span></label>
              <div className="flex gap-2">
                <Input placeholder="500.00 BDT" className="w-1/2" />
                <select className="w-1/2 h-10 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
                  <option>Cash</option>
                  <option>Card</option>
                </select>
              </div>
            </div>
          </div>
        </Section>

        <Section title="Patient's Personal Information">
          <div className="grid gap-4 md:grid-cols-4">
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Father Name</label>
              <Input placeholder="Enter Father Name" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Patient's Marital Status</label>
              <select className="flex h-10 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
                <option>Select...</option>
                <option>Single</option>
                <option>Married</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Patient's Spouse Name</label>
              <Input placeholder="Enter Patient's Spouse Name" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Blood Group</label>
              <select className="flex h-10 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
                <option>Select...</option>
                <option>A+</option>
                <option>O+</option>
                <option>B+</option>
                <option>AB+</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Patient's Height</label>
              <Input placeholder="Enter Patient's Height (cm)" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Patient's Weight</label>
              <Input placeholder="Enter Patient's Weight (kg)" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Patient's Occupation</label>
              <select className="flex h-10 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
                <option>Select...</option>
                <option>Employed</option>
                <option>Student</option>
              </select>
            </div>
          </div>
        </Section>

        <Section title="Address Information">
          <div className="grid gap-4 md:grid-cols-4">
             <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Division</label>
              <Input defaultValue="Barisal" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">District</label>
              <Input defaultValue="Barisal" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Upazila</label>
              <Input defaultValue="Barisal Sadar" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Post Office</label>
              <Input placeholder="Enter Post Office" />
            </div>
            <div className="col-span-1 md:col-span-2 space-y-1">
              <label className="text-sm font-medium text-slate-700">Street Address</label>
              <Input placeholder="Enter Street Address" />
            </div>
          </div>
        </Section>
        
        <Section title="Attendant Information">
          <div className="grid gap-4 md:grid-cols-4">
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Attendant Name</label>
              <Input placeholder="Enter Attendant Name" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Relationship with Patient</label>
              <select className="flex h-10 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
                <option>Select...</option>
                <option>Father</option>
                <option>Mother</option>
                <option>Spouse</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Phone Number</label>
              <Input placeholder="Enter phone number" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Attendant Address</label>
              <Input placeholder="Enter Attendant Address" />
            </div>
            <div className="col-span-1 md:col-span-2 space-y-1">
              <label className="text-sm font-medium text-slate-700">Remarks</label>
              <Input placeholder="Enter Remarks" />
            </div>
          </div>
        </Section>
      </div>

      <div className="fixed bottom-0 left-64 right-0 flex items-center justify-end gap-3 border-t border-slate-200 bg-white/80 backdrop-blur-md p-4 shadow-sm z-10">
        <Button variant="outline" className="text-red-500 hover:text-red-600 hover:bg-red-50 border-red-200">Cancel</Button>
        <Button className="bg-blue-600 text-white hover:bg-blue-700 shadow-sm border-transparent">Admit Patient</Button>
      </div>
    </div>
  );
}
