import React from "react";
import Header from "./components/Header";
import Username from "./components/Username";
import Password from "./components/Password";
import LoginButton from "./components/LoginButton";
import SecurityTips from "./components/SecurityTips";
import "./App2.css";

function App2() {
  return (
    <div className="page-container">
      {/* القسم اليسار */}
      <div className="left-side">
        <div className="login-box">
          <Header />
          <form>
            <Username />
            <Password />
            <LoginButton />
          </form>
        </div>
      </div>

      {/* القسم اليمين */}
      <SecurityTips />
    </div>
  );
}

export default App2;
