import React from "react";
import "./LoginBox.css";

function LoginBox() {
  return (
    <div className="login-box">
      <h2>Sign in to Chrome</h2>
      <p className="subtitle">Use your Google Account</p>

      <div className="input-group">
        <input type="text" placeholder="Email or phone" />
        <a href="#" className="link">
          Forgot email?
        </a>
      </div>

      <p className="hint">
        Not your computer? Use Guest mode to sign in privately.<br />
        <a href="#" className="link">Learn more about using Guest mode</a>
      </p>

      <div className="actions">
        <a href="#" className="link">Create account</a>
        <button className="next-btn">Next</button>
      </div>
    </div>
  );
}

export default LoginBox;
