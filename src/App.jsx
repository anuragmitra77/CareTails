import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Header, Footer } from "./components/layout";
import Home from "./pages/Home";
import ReportAnimal from "./pages/ReportAnimal";
import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";
import Fundraising from "./pages/Fundraising";
import Tracking from "./pages/Tracking";
import MapPage from "./pages/MapPage";
import NgosPage from "./pages/NgosPage";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-linear-to-br from-pink-50 to-white">
        <Header />
        
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/report" element={<ReportAnimal />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/fundraising" element={<Fundraising />} />
            <Route path="/tracking" element={<Tracking />} />
            <Route path="/map" element={<MapPage />} />
            <Route path="/ngos" element={<NgosPage />} />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  );
}
