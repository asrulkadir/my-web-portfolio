import { AnimatePresence } from 'framer-motion';
import React from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import NotFound from './pages/404';
import Home from './pages/home';
import ProjectDetail from './pages/project';

function App() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes key={location.pathname} location={location}>
        <Route path="/" element={<Home />} />
        <Route path="projects/:slug" element={<ProjectDetail />} />

        {/* Old pages now live as sections of the home page. */}
        <Route path="profile" element={<Navigate to="/#about" replace />} />
        <Route path="resume" element={<Navigate to="/#experience" replace />} />
        <Route path="portfolio/*" element={<Navigate to="/#work" replace />} />
        <Route path="contact" element={<Navigate to="/#contact" replace />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
}

export default App;
