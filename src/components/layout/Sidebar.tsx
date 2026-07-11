import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Pill, Activity, Syringe, Building2, Trees, FileText, HelpCircle, ChevronRight, ChevronDown } from "lucide-react";
import { cn } from "@/src/lib/utils";

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, path: "/" },
  { 
    id: "pharmacy", label: "Pharmacy", icon: Pill, 
    children: [
      { id: "setup", label: "Setup" },
      { id: "purchase-req", label: "Purchase Requisition" },
      { id: "product-req", label: "Product Requisition" },
      { id: "direct-purchase", label: "Direct Purchase" },
      { id: "pos", label: "POS" },
      { id: "invoice", label: "Invoice" },
    ]
  },
  { 
    id: "diagnosis", label: "Diagnosis", icon: Activity,
    children: [
      { id: "diag-setup", label: "Setup" },
      { id: "diag-mr", label: "Diagnosis MR Service" },
      { id: "diag-money", label: "Diagnosis Money Receipt" },
      { id: "sample-col", label: "Sample Collection", path: "/sample-collection" },
      { id: "diag-report", label: "Report" },
    ]
  },
  { id: "dialysis", label: "Dialysis", icon: Syringe, children: [] },
  { id: "indoor", label: "Indoor", icon: Building2, children: [] },
  { id: "outdoor", label: "Outdoor", icon: Trees, children: [] },
  { id: "report", label: "Report", icon: FileText, children: [] },
  { id: "support", label: "Support", icon: HelpCircle, children: [] },
  { id: "documents", label: "Documents", icon: FileText, path: "/documents", children: [] },
];

export default function Sidebar() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({ diagnosis: true });
  const location = useLocation();

  const toggleExpand = (id: string) => {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <aside className="w-64 border-r border-slate-200 bg-blue-50/50 flex flex-col h-full overflow-y-auto">
      <div className="p-4">
        <h1 className="text-xl font-bold text-blue-900 mb-2 tracking-tight">HIMS SYSTEM</h1>
      </div>
      
      <nav className="flex-1 space-y-1 px-3 py-2">
        {NAV_ITEMS.map((item) => {
          const isExpanded = expanded[item.id];
          const hasChildren = item.children && item.children.length > 0;
          const isActive = location.pathname === item.path;

          return (
            <div key={item.id}>
              {item.path && !hasChildren ? (
                <Link 
                  to={item.path}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                    isActive ? "bg-blue-100 text-blue-700" : "text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                  )}
                >
                  <item.icon className="h-5 w-5" />
                  {item.label}
                </Link>
              ) : (
                <button
                  onClick={() => toggleExpand(item.id)}
                  className={cn(
                    "flex w-full items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium transition-colors text-slate-700 hover:bg-blue-50 hover:text-blue-700",
                    isExpanded && "text-blue-700"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="h-5 w-5" />
                    {item.label}
                  </div>
                  {hasChildren && (
                    isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />
                  )}
                </button>
              )}

              {hasChildren && isExpanded && (
                <div className="ml-5 mt-1 space-y-1 border-l border-slate-200 pl-4">
                  {item.children!.map(child => (
                    <Link
                      key={child.id}
                      to={child.path || "#"}
                      className={cn(
                        "block rounded-md px-3 py-2 text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-700",
                        location.pathname === child.path && "bg-blue-100 text-blue-700 font-medium"
                      )}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </nav>
    </aside>
  );
}
