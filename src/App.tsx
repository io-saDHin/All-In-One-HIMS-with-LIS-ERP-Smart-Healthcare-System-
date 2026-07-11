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

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="admission" element={<PatientAdmission />} />
          <Route path="sample-collection" element={<SampleCollection />} />
          <Route path="documents" element={<SetupDocuments />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
