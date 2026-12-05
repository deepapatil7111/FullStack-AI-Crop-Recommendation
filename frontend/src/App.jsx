
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Recommendation from "./pages/Recommendation";
import CropInfo from "./pages/CropInfo";
import VerifyOTP from "./pages/verifyOTP";
import AIAssistant from "./pages/AIAssistant";
import History from "./pages/History";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-otp" element={<VerifyOTP />} />

        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/recommendation" element={<Recommendation />} />
        <Route path="/crop-info" element={<CropInfo />} />

        <Route path="/ai-assistant" element={<AIAssistant />} />

        {/* History Page */}
        <Route path="/history" element={<History />} />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
