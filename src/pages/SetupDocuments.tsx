import { useState } from "react";
import { FileText, Loader2, Download } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";

export default function SetupDocuments() {
  const [loading, setLoading] = useState(false);
  const [document, setDocument] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const generateDocument = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/generate-modules", {
        method: "POST",
      });
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || "Failed to generate document");
      }
      
      setDocument(data.document);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!document) return;
    
    const blob = new Blob([document], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'HIMS_Modules_Feature_List.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">System Documentation</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>150+ Modules List Generator</CardTitle>
          <CardDescription>
            Generate a comprehensive feature list document for the All-in-One Smart HIMS using Gemini 3.1 Pro.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4">
            <Button onClick={generateDocument} disabled={loading} className="gap-2 bg-slate-900 text-white hover:bg-slate-800">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileText className="h-4 w-4" />}
              {loading ? "Generating (This may take a moment)..." : "Generate Document"}
            </Button>
            
            {document && (
              <Button variant="outline" onClick={handleDownload} className="gap-2">
                <Download className="h-4 w-4" /> Download .md File
              </Button>
            )}
          </div>

          {error && (
            <div className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          {document && (
            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-6">
              <pre className="whitespace-pre-wrap text-sm text-slate-700 font-mono overflow-auto max-h-[600px]">
                {document}
              </pre>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
