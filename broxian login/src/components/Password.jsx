import React from "react";
import "./Password.css";

function Password() {
  return (
    <div className="input-group">
      <label htmlFor="password">Password*</label>
      <input type="password" id="password" placeholder="Enter password" required />
    </div>
  );
}

export default Password;

