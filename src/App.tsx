/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Dashboard from "./pages/Dashboard";
import PatientAdmission from "./pages/PatientAdmission";
import SampleCollection from "./pages/SampleCollection";
import SetupDocuments from "./pages/SetupDocuments";
import DiagnosticAI from "./pages/DiagnosticAI";
import Reporting from "./pages/Reporting";
import DriveDocs from "./pages/DriveDocs";
import PharmacyInventory from "./pages/PharmacyInventory";
import LISDashboard from "./pages/LISDashboard";
import ResultEntry from "./pages/ResultEntry";
import ReportDelivery from "./pages/ReportDelivery";
import PACSViewer from "./pages/PACSViewer";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="admission" element={<PatientAdmission />} />
          <Route path="sample-collection" element={<SampleCollection />} />
          <Route path="documents" element={<SetupDocuments />} />
          <Route path="diagnostic-ai" element={<DiagnosticAI />} />
          <Route path="reporting" element={<Reporting />} />
          <Route path="drive" element={<DriveDocs />} />
          <Route path="pharmacy-inventory" element={<PharmacyInventory />} />
          <Route path="lis-dashboard" element={<LISDashboard />} />
          <Route path="result-entry" element={<ResultEntry />} />
          <Route path="report-delivery" element={<ReportDelivery />} />
          <Route path="pacs-viewer" element={<PACSViewer />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
