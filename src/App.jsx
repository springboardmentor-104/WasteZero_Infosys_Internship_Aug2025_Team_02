import React from "react";
import { Routes, Route } from "react-router-dom";
import AuthPage from "./components/AuthPage";
import VerifyOTP from "./components/VerifyOTP";

function App() {
  return (
    <Routes>
      <Route path="/" element={<AuthPage />} />
      <Route path="/verifyotp" element={<VerifyOTP />} />
    </Routes>
  );
}

export default App;
