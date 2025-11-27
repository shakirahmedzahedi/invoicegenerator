// src/App.js

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";

// Page components (you can create them as simple placeholders for now)
import TemplatesPage from "./pages/TemplatesPage";
import BlogPage from "./pages/BlogsPage";
import ContactPage from "./pages/ContactPage";
import { HomePage } from "./pages/HomePage";
import ItemManager from "./components/ItemManager";
import Footer from "./components/Footer";
import { Box } from "@mui/material";
import PrivacePage from "./pages/PrivacePage";

export default function App() {
  return (
    <Box>
    <Router>
      <Header /> {/* Always visible */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/templates" element={<TemplatesPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/invoice" element={<ItemManager />} />
        <Route path="/privacy" element={<PrivacePage />} />
      </Routes>
      <Footer /> {/* Always visible */}
    </Router>
    </Box>
  );
}
