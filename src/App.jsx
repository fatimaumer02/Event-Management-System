import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import HeroSection from "./pages/hero";
import EventsPage from "./pages/events";
import EventIntro from "./pages/about";
import JoinEventSection from "./pages/joinevents";
import MembersPage from "./pages/orginizer";
import TechEventGallery from "./pages/techgallary";
import StatsSection from "./pages/count";
import SpeakersSection from "./pages/speakers";
import AdminLogin from "./pages/adminlogin";  // ✅ Import login
import Dashboard from "./components/dashboard";    // ✅ Import dashboard
import Footer from "./components/footer"

function App() {
  const [isAdmin, setIsAdmin] = useState(false);

  return (
    <Router>
      {/* Pass state to Navbar */}
      <Navbar isAdmin={isAdmin} setIsAdmin={setIsAdmin} />
      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <>
              <HeroSection />
              <EventIntro />
              <JoinEventSection />
              <MembersPage />
              <TechEventGallery />
              <StatsSection />
              <SpeakersSection />
              <Footer/>
            </>
          }
        />

        {/* Other Pages */}
        <Route path="/about" element={<EventIntro />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/gallery" element={<TechEventGallery />} />
        <Route path="/speakers" element={<SpeakersSection />} />
        <Route path="/organizers" element={<MembersPage />} />

        {/* Admin Pages */}
        <Route path="/login" element={<AdminLogin setIsAdmin={setIsAdmin} />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;


