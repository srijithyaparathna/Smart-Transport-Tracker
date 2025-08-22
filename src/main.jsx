import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Login from './pages/Login.tsx';

const rootElement = document.getElementById('root');
if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <Router>
        <Routes>
          {/* Login Routes */}
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />

          {/* All other routes handled by App */}
          <Route path="/*" element={<App />} />
        </Routes>
      </Router>
    </StrictMode>
  );
}
