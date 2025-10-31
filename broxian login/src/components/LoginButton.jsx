import React from "react";
import "./LoginButton.css";

function LoginButton() {
  return (
    <div className="button-group">
      <button type="submit">Log In</button>
      <a href="#">Forgot password?</a>
    </div>
  );
}

export default LoginButton;

