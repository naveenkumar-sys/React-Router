import axios from "axios";
import React, { useState } from "react";

const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/user/register",
        formData
      );
      alert(res.data.message);
    } catch (error) {
      alert(error.response?.data?.message || "registration  failed");
    }
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div>
          <label>username:</label>
          <input
            type="text"
            name="username"
            placeholder="Enter your username"
            required
            className="border "
            onChange={(e) => handleChange(e)}
          />
        </div>
        <div>
          <label>email:</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            required
            className="border"
            onChange={(e) => handleChange(e)}
          />
        </div>
        <div>
          <label>password:</label>
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            required
            className="border"
            onChange={(e) => handleChange(e)}
          />
        </div>
        <button type="submit" className="border">
          Submit
        </button>
      </form>
    </div>
  );
};

export default Register;
