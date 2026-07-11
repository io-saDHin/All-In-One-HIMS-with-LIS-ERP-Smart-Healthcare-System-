import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight text-slate-900">Dashboard</h1>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="border-t-4 border-t-blue-600">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500 uppercase tracking-wider">Patients</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline justify-between">
              <div className="text-3xl font-bold text-slate-900">124</div>
              <div className="text-sm font-medium text-green-600">+12%</div>
            </div>
            <p className="text-xs text-slate-500 mt-1">Current Admissions</p>
          </CardContent>
        </Card>
        
        <Card className="border-t-4 border-t-green-600">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500 uppercase tracking-wider">Doctors</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline justify-between">
              <div className="text-3xl font-bold text-slate-900">45</div>
              <div className="text-sm font-medium text-slate-500">Active</div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-t-4 border-t-purple-600">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500 uppercase tracking-wider">Pharmacy</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline justify-between">
              <div className="text-3xl font-bold text-slate-900">1,204</div>
              <div className="text-sm font-medium text-red-600">Low Stock: 12</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
