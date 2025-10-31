import React from "react";
import GoogleLogo from "./components/GoogleLogo";
import LoginBox from "./components/LoginBox";
import Footer from "./components/Footer";
import LanguageBar from "./components/LanguageBar";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <div className="login-section">
        <GoogleLogo />
        <LoginBox />
      </div>
      <LanguageBar />
      <Footer />
    </div>
  );
}

export default App;
