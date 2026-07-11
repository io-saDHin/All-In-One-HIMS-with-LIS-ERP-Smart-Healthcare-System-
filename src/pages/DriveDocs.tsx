import { useState, useEffect } from "react";
import { User } from "firebase/auth";
import { FileText, HardDrive, LogOut, Loader2, Folder, Table, Mail, MessageSquare } from "lucide-react";
import { initAuth, googleSignIn, logout, getAccessToken } from "../lib/firebase";

export default function DriveDocs() {
  const [needsAuth, setNeedsAuth] = useState(true);
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  
  const [activeTab, setActiveTab] = useState<'drive' | 'sheets' | 'gmail' | 'chat'>('drive');
  
  const [files, setFiles] = useState<any[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  
  const [sheets, setSheets] = useState<any[]>([]);
  const [emails, setEmails] = useState<any[]>([]);
  const [spaces, setSpaces] = useState<any[]>([]);

  useEffect(() => {
    const unsubscribe = initAuth(
      (user, t) => {
        setUser(user);
        setToken(t);
        setNeedsAuth(false);
        fetchDriveFiles(t);
        fetchSheets(t);
        fetchEmails(t);
        fetchSpaces(t);
      },
      () => {
        setNeedsAuth(true);
        setUser(null);
        setToken(null);
        setFiles([]);
        setSheets([]);
        setEmails([]);
        setSpaces([]);
      }
    );
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    setIsLoggingIn(true);
    try {
      const result = await googleSignIn();
      if (result) {
        setToken(result.accessToken);
        setUser(result.user);
        setNeedsAuth(false);
        fetchDriveFiles(result.accessToken);
        fetchSheets(result.accessToken);
        fetchEmails(result.accessToken);
        fetchSpaces(result.accessToken);
      }
    } catch (err) {
      console.error("Login failed:", err);
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await logout();
  };

  const fetchDriveFiles = async (accessToken: string) => {
    setLoadingData(true);
    try {
      const res = await fetch("https://www.googleapis.com/drive/v3/files?pageSize=15&fields=files(id,name,mimeType,webViewLink)&q='me' in owners and mimeType != 'application/vnd.google-apps.spreadsheet'", {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      const data = await res.json();
      if (data.files) setFiles(data.files);
    } catch (err) {
      console.error("Failed to fetch drive files", err);
    } finally {
      setLoadingData(false);
    }
  };

  const fetchSheets = async (accessToken: string) => {
    try {
      const res = await fetch("https://www.googleapis.com/drive/v3/files?pageSize=15&fields=files(id,name,mimeType,webViewLink)&q='me' in owners and mimeType = 'application/vnd.google-apps.spreadsheet'", {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      const data = await res.json();
      if (data.files) setSheets(data.files);
    } catch (err) {
      console.error("Failed to fetch sheets", err);
    }
  };

  const fetchEmails = async (accessToken: string) => {
    try {
      const res = await fetch("https://gmail.googleapis.com/gmail/v1/users/me/messages?maxResults=10", {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      const data = await res.json();
      if (data.messages) {
        const fullMessages = await Promise.all(
          data.messages.map(async (msg: any) => {
            const mRes = await fetch(`https://gmail.googleapis.com/gmail/v1/users/me/messages/${msg.id}`, {
              headers: { Authorization: `Bearer ${accessToken}` },
            });
            return await mRes.json();
          })
        );
        setEmails(fullMessages);
      }
    } catch (err) {
      console.error("Failed to fetch emails", err);
    }
  };

  const fetchSpaces = async (accessToken: string) => {
    try {
      const res = await fetch("https://chat.googleapis.com/v1/spaces", {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      const data = await res.json();
      if (data.spaces) setSpaces(data.spaces);
    } catch (err) {
      console.error("Failed to fetch spaces", err);
    }
  };

  const getSubject = (headers: any[]) => {
    const subjectHeader = headers?.find(h => h.name === 'Subject');
    return subjectHeader ? subjectHeader.value : 'No Subject';
  };

  const getFrom = (headers: any[]) => {
    const fromHeader = headers?.find(h => h.name === 'From');
    return fromHeader ? fromHeader.value : 'Unknown';
  };

  const isDoc = (mimeType: string) => mimeType === "application/vnd.google-apps.document";
  const isFolder = (mimeType: string) => mimeType === "application/vnd.google-apps.folder";

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-100 text-blue-700 rounded-xl">
            <HardDrive className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Workspace Integrations</h1>
            <p className="text-slate-500">Access your Google Workspace directly.</p>
          </div>
        </div>
        
        {!needsAuth && user && (
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <img src={user.photoURL || ""} alt="" className="w-8 h-8 rounded-full border border-slate-200" />
              <span>{user.email}</span>
            </div>
            <button onClick={handleLogout} className="text-slate-500 hover:text-red-600 transition-colors p-2 rounded-lg hover:bg-red-50">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>

      {needsAuth ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center max-w-md mx-auto shadow-sm mt-10">
          <HardDrive className="w-16 h-16 mx-auto text-blue-500 mb-4" />
          <h2 className="text-xl font-bold text-slate-800 mb-2">Connect Google Workspace</h2>
          <p className="text-slate-500 mb-6 text-sm">
            Sign in with Google to view your Drive, Sheets, Gmail, and Chat directly within the dashboard.
          </p>
          
          <button 
            onClick={handleLogin} 
            disabled={isLoggingIn}
            className="w-full flex justify-center items-center gap-3 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold py-3 px-4 rounded-xl transition-colors shadow-sm disabled:opacity-50"
          >
            {isLoggingIn ? <Loader2 className="w-5 h-5 animate-spin" /> : (
              <svg width="24" height="24" viewBox="0 0 48 48">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                <path fill="none" d="M0 0h48v48H0z"></path>
              </svg>
            )}
            Sign in with Google
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="flex border-b border-slate-200 bg-slate-50">
            <button onClick={() => setActiveTab('drive')} className={`px-4 py-3 text-sm font-semibold border-b-2 flex items-center gap-2 ${activeTab === 'drive' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>
              <HardDrive className="w-4 h-4" /> Drive
            </button>
            <button onClick={() => setActiveTab('sheets')} className={`px-4 py-3 text-sm font-semibold border-b-2 flex items-center gap-2 ${activeTab === 'sheets' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>
              <Table className="w-4 h-4" /> Sheets
            </button>
            <button onClick={() => setActiveTab('gmail')} className={`px-4 py-3 text-sm font-semibold border-b-2 flex items-center gap-2 ${activeTab === 'gmail' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>
              <Mail className="w-4 h-4" /> Gmail
            </button>
            <button onClick={() => setActiveTab('chat')} className={`px-4 py-3 text-sm font-semibold border-b-2 flex items-center gap-2 ${activeTab === 'chat' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>
              <MessageSquare className="w-4 h-4" /> Chat
            </button>
          </div>
          
          <div className="p-4 min-h-[400px]">
            {loadingData ? (
              <div className="flex justify-center items-center h-48">
                <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
              </div>
            ) : (
              <>
                {activeTab === 'drive' && (
                  files.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-48 text-slate-400">
                      <HardDrive className="w-10 h-10 mb-2 opacity-30" />
                      <p>No recent files found.</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {files.map(f => (
                        <a key={f.id} href={f.webViewLink} target="_blank" rel="noreferrer" className="flex items-start gap-3 p-3 border border-slate-200 rounded-xl hover:bg-slate-50 hover:border-blue-300 transition-colors group">
                          <div className="p-2 bg-slate-100 rounded-lg group-hover:bg-blue-100 text-slate-500 group-hover:text-blue-600">
                            {isDoc(f.mimeType) ? <FileText className="w-5 h-5 text-blue-600" /> : isFolder(f.mimeType) ? <Folder className="w-5 h-5 text-slate-600" /> : <HardDrive className="w-5 h-5" />}
                          </div>
                          <div className="overflow-hidden">
                            <p className="font-medium text-slate-800 truncate text-sm mb-0.5">{f.name}</p>
                            <p className="text-xs text-slate-500 truncate">{isDoc(f.mimeType) ? "Google Doc" : isFolder(f.mimeType) ? "Folder" : "File"}</p>
                          </div>
                        </a>
                      ))}
                    </div>
                  )
                )}

                {activeTab === 'sheets' && (
                  sheets.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-48 text-slate-400">
                      <Table className="w-10 h-10 mb-2 opacity-30" />
                      <p>No spreadsheets found.</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {sheets.map(f => (
                        <a key={f.id} href={f.webViewLink} target="_blank" rel="noreferrer" className="flex items-start gap-3 p-3 border border-slate-200 rounded-xl hover:bg-slate-50 hover:border-green-300 transition-colors group">
                          <div className="p-2 bg-slate-100 rounded-lg group-hover:bg-green-100 text-slate-500 group-hover:text-green-600">
                            <Table className="w-5 h-5 text-green-600" />
                          </div>
                          <div className="overflow-hidden">
                            <p className="font-medium text-slate-800 truncate text-sm mb-0.5">{f.name}</p>
                            <p className="text-xs text-slate-500 truncate">Google Sheet</p>
                          </div>
                        </a>
                      ))}
                    </div>
                  )
                )}

                {activeTab === 'gmail' && (
                  emails.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-48 text-slate-400">
                      <Mail className="w-10 h-10 mb-2 opacity-30" />
                      <p>No recent emails found.</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {emails.map((email) => (
                        <div key={email.id} className="p-4 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
                          <p className="font-bold text-slate-800 truncate mb-1">{getSubject(email.payload?.headers)}</p>
                          <p className="text-sm text-slate-500 truncate">{getFrom(email.payload?.headers)}</p>
                          <p className="text-sm text-slate-400 truncate mt-2">{email.snippet}</p>
                        </div>
                      ))}
                    </div>
                  )
                )}

                {activeTab === 'chat' && (
                  spaces.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-48 text-slate-400">
                      <MessageSquare className="w-10 h-10 mb-2 opacity-30" />
                      <p>No chat spaces found.</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {spaces.map((space) => (
                        <a key={space.name} href={`https://chat.google.com/room/${space.name.split('/')[1]}`} target="_blank" rel="noreferrer" className="flex items-center gap-3 p-4 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
                          <div className="p-2 bg-blue-100 text-blue-600 rounded-full">
                            <MessageSquare className="w-5 h-5" />
                          </div>
                          <div className="overflow-hidden">
                            <p className="font-bold text-slate-800 truncate">{space.displayName || 'Direct Message'}</p>
                            <p className="text-xs text-slate-500 capitalize">{space.spaceType.replace('_', ' ').toLowerCase()}</p>
                          </div>
                        </a>
                      ))}
                    </div>
                  )
                )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
