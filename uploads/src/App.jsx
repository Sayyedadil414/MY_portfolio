import { Routes, Route, Navigate } from "react-router-dom";
import { Layout } from "./components/Layout.jsx";
import { HomePage } from "./pages/HomePage.jsx";
import { ResumePage } from "./pages/ResumePage.jsx";
import { ContactPage } from "./pages/ContactPage.jsx";
import { CertificationsPage } from "./pages/CertificationsPage.jsx";
import { ProjectsPage } from "./pages/ProjectsPage.jsx";
import { AdminResumePage } from "./pages/AdminResumePage.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="resume" element={<ResumePage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="certifications" element={<CertificationsPage />} />
        <Route path="projects" element={<ProjectsPage />} />
      </Route>
      <Route path="/admin/resume" element={<AdminResumePage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
