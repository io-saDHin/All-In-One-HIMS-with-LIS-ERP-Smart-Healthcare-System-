import { useState } from "react";
import { Pill, AlertTriangle, AlertCircle, CheckCircle, Search, Plus, Package } from "lucide-react";

// Mock data
const INITIAL_INVENTORY = [
  { id: 1, name: "Amoxicillin 500mg", category: "Antibiotic", quantity: 1500, threshold: 500, expiry: "2027-05-12", status: "In Stock" },
  { id: 2, name: "Paracetamol 500mg", category: "Analgesic", quantity: 450, threshold: 1000, expiry: "2026-11-20", status: "Low Stock" },
  { id: 3, name: "Ciprofloxacin 250mg", category: "Antibiotic", quantity: 80, threshold: 200, expiry: "2026-08-15", status: "Low Stock" },
  { id: 4, name: "Lisinopril 10mg", category: "Antihypertensive", quantity: 0, threshold: 300, expiry: "2027-01-10", status: "Out of Stock" },
  { id: 5, name: "Omeprazole 20mg", category: "Proton Pump Inhibitor", quantity: 2100, threshold: 500, expiry: "2028-02-28", status: "In Stock" },
  { id: 6, name: "Azithromycin 250mg", category: "Antibiotic", quantity: 150, threshold: 100, expiry: "2026-09-01", status: "Expiring Soon" }, // Setting expiring soon if within 3-6 months (mock status)
];

export default function PharmacyInventory() {
  const [searchTerm, setSearchTerm] = useState("");
  const [inventory] = useState(INITIAL_INVENTORY);
  const [filter, setFilter] = useState("All");

  const filteredInventory = inventory.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === "All" || item.status === filter;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "In Stock": return "bg-emerald-100 text-emerald-700 border-emerald-200";
      case "Low Stock": return "bg-orange-100 text-orange-700 border-orange-200";
      case "Out of Stock": return "bg-red-100 text-red-700 border-red-200";
      case "Expiring Soon": return "bg-yellow-100 text-yellow-700 border-yellow-200";
      default: return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "In Stock": return <CheckCircle className="w-4 h-4 mr-1.5" />;
      case "Low Stock": return <AlertTriangle className="w-4 h-4 mr-1.5" />;
      case "Out of Stock": return <AlertCircle className="w-4 h-4 mr-1.5" />;
      case "Expiring Soon": return <AlertTriangle className="w-4 h-4 mr-1.5" />;
      default: return null;
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-indigo-100 text-indigo-700 rounded-xl">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Pharmacy Inventory</h1>
            <p className="text-slate-500">Track medication stock, expiry dates, and low-stock alerts.</p>
          </div>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 shadow-sm transition-colors">
          <Plus className="w-5 h-5" /> Add Medicine
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 rounded-lg bg-indigo-100">
            <Pill className="w-6 h-6 text-indigo-600" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-500">Total Items</p>
            <p className="text-xl font-bold text-slate-900">{inventory.length}</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 rounded-lg bg-orange-100">
            <AlertTriangle className="w-6 h-6 text-orange-600" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-500">Low Stock</p>
            <p className="text-xl font-bold text-slate-900">{inventory.filter(i => i.status === "Low Stock").length}</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 rounded-lg bg-red-100">
            <AlertCircle className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-500">Out of Stock</p>
            <p className="text-xl font-bold text-slate-900">{inventory.filter(i => i.status === "Out of Stock").length}</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 rounded-lg bg-yellow-100">
            <AlertTriangle className="w-6 h-6 text-yellow-600" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-500">Expiring Soon</p>
            <p className="text-xl font-bold text-slate-900">{inventory.filter(i => i.status === "Expiring Soon").length}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-200 bg-slate-50 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="relative w-full sm:w-96">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search medications..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-sm font-medium"
            />
          </div>
          <div className="flex gap-2 w-full sm:w-auto flex-wrap">
            {["All", "Low Stock", "Out of Stock", "Expiring Soon"].map(status => (
              <button 
                key={status}
                onClick={() => setFilter(status)}
                className={`px-3 py-1.5 text-sm font-semibold rounded-lg border transition-colors ${filter === status ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-50'}`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/50">
                <th className="p-4 text-sm font-bold text-slate-600">Medicine Name</th>
                <th className="p-4 text-sm font-bold text-slate-600">Category</th>
                <th className="p-4 text-sm font-bold text-slate-600">Quantity</th>
                <th className="p-4 text-sm font-bold text-slate-600">Expiry Date</th>
                <th className="p-4 text-sm font-bold text-slate-600">Status</th>
                <th className="p-4 text-sm font-bold text-slate-600 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredInventory.length > 0 ? filteredInventory.map(item => (
                <tr key={item.id} className="border-b border-slate-100 hover:bg-slate-50/80 transition-colors">
                  <td className="p-4 font-bold text-slate-900">{item.name}</td>
                  <td className="p-4 text-slate-500 font-medium">{item.category}</td>
                  <td className="p-4">
                    <span className={`font-bold ${item.quantity <= item.threshold ? 'text-orange-600' : 'text-slate-700'}`}>
                      {item.quantity}
                    </span>
                    <span className="text-slate-400 text-xs ml-1 font-medium">/ {item.threshold} min</span>
                  </td>
                  <td className="p-4 font-medium text-slate-700">{new Date(item.expiry).toLocaleDateString()}</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold border ${getStatusColor(item.status)}`}>
                      {getStatusIcon(item.status)}
                      {item.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button className="text-blue-600 hover:text-blue-800 text-sm font-bold hover:underline">
                      Manage
                    </button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-500 font-medium">
                    No medications found matching your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
