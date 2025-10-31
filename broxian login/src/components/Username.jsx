import React from "react";
import "./Username.css";

function Username() {
  return (
    <div className="input-group">
      <label htmlFor="username">Username*</label>
      <input type="text" id="username" placeholder="Enter your username" required />
      <small className="error-text">Username is required</small>
    </div>
  );
}

export default Username;
