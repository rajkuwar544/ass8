import { useState } from "react";
import { getDatabase, ref, set } from "firebase/database";
import { app } from "./firebase";
import "./App.css";

const db = getDatabase(app);

function App() {
  const [formData, setFormData] = useState({
    email: "",
    username: "",
    age: "",
    dob: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const putData = (e) => {
    e.preventDefault();

    set(ref(db, "users/" + formData.username), {
      email: formData.email,
      username: formData.username,
      age: formData.age,
      dob: formData.dob,
    });

    alert("Data saved successfully!");

    setFormData({
      email: "",
      username: "",
      age: "",
      dob: "",
    });
  };

  return (
    <div className="container">
      <div className="form-card">
        <h1>Firebase User Form</h1>
        <p>Fill your details and save them</p>

        <form onSubmit={putData}>
          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Username</label>
            <input
              type="text"
              name="username"
              placeholder="Enter username"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Age</label>
            <input
              type="number"
              name="age"
              placeholder="Enter age"
              value={formData.age}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Date of Birth</label>
            <input
              type="date"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit">Save Data</button>
        </form>
      </div>
    </div>
  );
}

export default App;