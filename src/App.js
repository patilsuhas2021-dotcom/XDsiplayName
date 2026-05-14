import React, { useState } from "react";
import "./App.css";

function App() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [fullName, setFullName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Prevent submit if fields are empty
    if (!firstName || !lastName) {
      return;
    }

    setFullName(`${firstName} ${lastName}`);
  };

  return (
    <div className="container">
      <h1>Full Name Display</h1>

      {/* FORM ELEMENT */}
      <form onSubmit={handleSubmit}>
        
        {/* FIRST NAME INPUT */}
        <div className="input-group">
          <label>First Name:</label>
          <input
            type="text"
            placeholder="Enter first name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
          />
        </div>

        {/* LAST NAME INPUT */}
        <div className="input-group">
          <label>Last Name:</label>
          <input
            type="text"
            placeholder="Enter last name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required
          />
        </div>

        {/* BUTTON ELEMENT */}
        <button type="submit">Submit</button>
      </form>

      {/* DISPLAY FULL NAME */}
      {fullName && (
        <h2>
          Full Name: {fullName}
        </h2>
      )}
    </div>
  );
}

export default App;