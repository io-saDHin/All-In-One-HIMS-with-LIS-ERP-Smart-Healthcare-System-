import { useState } from "react";
import { Activity, BrainCircuit, AlertCircle, FileText, ChevronRight } from "lucide-react";

interface Diagnosis {
  condition: string;
  confidence: number;
  reasoning: string;
  literatureLink: string;
}

interface AIResponse {
  diagnoses: Diagnosis[];
  recommendedTests: string[];
}

export default function DiagnosticAI() {
  const [symptoms, setSymptoms] = useState("");
  const [history, setHistory] = useState("");
  const [labResults, setLabResults] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AIResponse | null>(null);
  const [error, setError] = useState("");

  const handleAnalyze = async () => {
    if (!symptoms) {
      setError("Please provide at least some symptoms to analyze.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      // NOTE: In a real system, you'd want a robust anonymization step before sending.
      // Here, we trust the physician to provide anonymized data as requested.
      const res = await fetch("/api/diagnostic-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ symptoms, history, labResults }),
      });

      if (!res.ok) {
        throw new Error("Failed to analyze data");
      }

      const data = await res.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-blue-100 text-blue-700 rounded-xl">
          <BrainCircuit className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">AI Diagnostic Assistant</h1>
          <p className="text-slate-500">Analyze anonymized patient data to generate diagnostic insights and test recommendations.</p>
        </div>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 p-4 rounded-xl flex gap-3 text-sm">
        <AlertCircle className="w-5 h-5 shrink-0" />
        <p>
          <strong>HIPAA Compliance Notice:</strong> Please ensure all Personally Identifiable Information (PII) 
          such as names, contact details, and precise dates of birth are completely removed from the text before analysis.
          This tool is for assistance only and does not replace professional medical judgment.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-5">
            <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5 text-blue-600" />
              Patient Clinical Data
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Symptoms (Required)</label>
                <textarea 
                  value={symptoms}
                  onChange={e => setSymptoms(e.target.value)}
                  placeholder="e.g. 45yo male presenting with acute chest pain, shortness of breath..."
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none h-24 resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Medical History</label>
                <textarea 
                  value={history}
                  onChange={e => setHistory(e.target.value)}
                  placeholder="e.g. History of hypertension, type 2 diabetes..."
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none h-20 resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">LIS/RIS Lab & Imaging Results</label>
                <textarea 
                  value={labResults}
                  onChange={e => setLabResults(e.target.value)}
                  placeholder="e.g. Elevated troponin levels, clear chest X-ray..."
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none h-20 resize-none"
                />
              </div>

              {error && <p className="text-red-600 text-sm font-medium">{error}</p>}

              <button 
                onClick={handleAnalyze}
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl shadow-sm transition-colors flex justify-center items-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Analyzing Data...
                  </>
                ) : (
                  <>
                    <BrainCircuit className="w-5 h-5" />
                    Run AI Analysis
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div>
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-5 h-full">
            <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600" />
              Diagnostic Insights
            </h2>

            {!result && !loading && (
              <div className="h-64 flex flex-col items-center justify-center text-slate-400">
                <BrainCircuit className="w-12 h-12 mb-3 opacity-20" />
                <p>Provide clinical data and run analysis to see insights.</p>
              </div>
            )}

            {loading && (
              <div className="h-64 flex flex-col items-center justify-center text-blue-600 space-y-4">
                <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
                <p className="font-medium animate-pulse">Processing clinical vectors...</p>
              </div>
            )}

            {result && !loading && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-slate-800 mb-3 uppercase tracking-wider text-xs">Potential Diagnoses</h3>
                  <div className="space-y-3">
                    {result.diagnoses.map((diag, i) => (
                      <div key={i} className="p-4 rounded-xl border border-slate-200 bg-slate-50">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-bold text-slate-900 text-lg">{diag.condition}</h4>
                          <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${diag.confidence > 80 ? 'bg-green-100 text-green-700' : diag.confidence > 50 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                            {diag.confidence}% Match
                          </span>
                        </div>
                        <p className="text-sm text-slate-600 mb-3 leading-relaxed">{diag.reasoning}</p>
                        <a 
                          href={diag.literatureLink} 
                          target="_blank" 
                          rel="noreferrer"
                          className="inline-flex items-center text-xs font-bold text-blue-600 hover:text-blue-800"
                        >
                          View Literature <ChevronRight className="w-3 h-3 ml-1" />
                        </a>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-slate-800 mb-3 uppercase tracking-wider text-xs">Recommended Tests</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {result.recommendedTests.map((test, i) => (
                      <li key={i} className="flex items-center gap-2 p-2 bg-blue-50 text-blue-900 text-sm font-medium rounded-lg border border-blue-100">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                        {test}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
