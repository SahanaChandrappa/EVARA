import React from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Toaster } from "sonner";

import Home from "@/pages/Home";
import About from "@/pages/About";
import Services from "@/pages/Services";
import Framework from "@/pages/Framework";
import Industries from "@/pages/Industries";
import Contact from "@/pages/Contact";
import BookConsultation from "@/pages/BookConsultation";
import Admin from "@/pages/Admin";
import PageTransition from "@/components/PageTransition";

function ScrollToTop() {
  const location = useLocation();
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);
  return null;
}

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <ScrollToTop />
        <PageTransition />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/framework" element={<Framework />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/book" element={<BookConsultation />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
        <Toaster
          position="top-right"
          richColors
          toastOptions={{
            style: {
              fontFamily: "Manrope, sans-serif",
              borderRadius: "0.75rem",
            },
          }}
        />
      </BrowserRouter>
    </div>
  );
}

export default App;
