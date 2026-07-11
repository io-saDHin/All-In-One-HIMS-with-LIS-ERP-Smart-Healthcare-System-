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
      { id: "inventory", label: "Inventory", path: "/pharmacy-inventory" },
      { id: "purchase-req", label: "Purchase Requisition" },
      { id: "product-req", label: "Product Requisition" },
      { id: "direct-purchase", label: "Direct Purchase" },
      { id: "pos", label: "POS" },
      { id: "invoice", label: "Invoice" },
    ]
  },
  { 
    id: "clinical", label: "Clinical & Diagnostic", icon: Activity,
    children: [
      { id: "lis-dashboard", label: "LIS Dashboard", path: "/lis-dashboard" },
      { id: "sample-collection", label: "Sample Collection", path: "/sample-collection" },
      { id: "result-entry", label: "Result Entry", path: "/result-entry" },
      { id: "report-delivery", label: "Report Delivery", path: "/report-delivery" },
      { id: "pacs-viewer", label: "Cloud PACS", path: "/pacs-viewer" },
    ]
  },
  { id: "indoor", label: "Indoor Admission", icon: Building2, path: "/admission", children: [] },
  { id: "dialysis", label: "Dialysis", icon: Syringe, children: [] },
  { id: "outdoor", label: "Outdoor", icon: Trees, children: [] },
  { id: "report", label: "Report", icon: FileText, children: [] },
  { id: "support", label: "Support", icon: HelpCircle, children: [] },
  { id: "documents", label: "Documents", icon: FileText, path: "/documents", children: [] },
  { id: "diagnostic-ai", label: "Diagnostic AI", icon: Activity, path: "/diagnostic-ai", children: [] },
  { id: "reporting", label: "Advanced Reporting", icon: FileText, path: "/reporting", children: [] },
  { id: "drive", label: "Google Workspace", icon: Building2, path: "/drive", children: [] },
];

export default function Sidebar() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({ diagnosis: true });
  const location = useLocation();

  const toggleExpand = (id: string) => {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <aside className="w-64 border-r border-slate-200 bg-slate-50 flex flex-col h-full overflow-y-auto">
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
                    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold transition-colors",
                    isActive ? "bg-white text-blue-700 shadow-sm border border-slate-200" : "text-slate-600 hover:bg-white hover:shadow-sm hover:border-slate-200 border border-transparent hover:text-blue-700"
                  )}
                >
                  <item.icon className="h-5 w-5" />
                  {item.label}
                </Link>
              ) : (
                <button
                  onClick={() => toggleExpand(item.id)}
                  className={cn(
                    "flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-bold transition-colors text-slate-600 hover:bg-white hover:shadow-sm hover:border-slate-200 border border-transparent hover:text-blue-700",
                    isExpanded && "bg-white text-blue-700 shadow-sm border-slate-200"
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
                        "block rounded-xl px-3 py-2 text-sm font-medium text-slate-600 hover:bg-white hover:shadow-sm border border-transparent hover:border-slate-200 hover:text-blue-700",
                        location.pathname === child.path && "bg-white border-slate-200 shadow-sm text-blue-700 font-bold"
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
