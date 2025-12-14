import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import RegisterStudent from "./pages/RegisterStudent";
import FetchStudents from "./pages/FetchStudents";
import EditStudent from "./pages/EditStudent";

export default function App() {
  return (
    <>
      {/* GLOBAL NAVBAR */}
      <Navbar />

      {/* PAGE ROUTES */}
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/register" element={<RegisterStudent />} />
        <Route path="/students" element={<FetchStudents />} />
        <Route path="/students/edit/:id" element={<EditStudent />} />
      </Routes>
    </>
  );
}
