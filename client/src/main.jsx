import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./app.css";
import App from "./App.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Process from "./pages/Process.jsx";
import Capabilities from "./pages/Capabilities.jsx";
import Contact from "./pages/Contact.jsx";
import InterviewSetup from "./pages/InterviewSetup.jsx";
import InterviewRoom from "./pages/InterviewRoom.jsx";
import History from "./pages/History.jsx";
import Profile from "./pages/Profile.jsx";
import AuthPage from "./pages/AuthPage.jsx";
import { Protected } from "./components/AppShell.jsx";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/process" element={<Process />} />
          <Route path="/capabilities" element={<Capabilities />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<AuthPage />} />
          <Route path="/dashboard" element={<Protected><Dashboard /></Protected>} />
          <Route path="/interview/setup" element={<Protected><InterviewSetup /></Protected>} />
          <Route path="/interview/:id" element={<Protected><InterviewRoom /></Protected>} />
          <Route path="/history" element={<Protected><History /></Protected>} />
          <Route path="/profile" element={<Protected><Profile /></Protected>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
);
