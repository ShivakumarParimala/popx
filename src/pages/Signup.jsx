import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { saveUser } from "../utils/storage";
import Input from "../components/Input";

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    company: "",
    agency: "No"
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    // Basic validation
    if (!form.name || !form.email || !form.password) {
      alert("Please fill all required fields");
      return;
    }

    saveUser(form); // save to localStorage
    alert("Signup successful!");
    navigate("/login"); // redirect to login
  };

  return (
    <div style={{ minHeight: "100vh", padding: 40, background: "#fff" }}>
      <h2 style={{ fontWeight: "bold", marginBottom: 10 }}>Create your PopX account</h2>
      <p style={{ color: "#777", marginBottom: 30 }}>Start your journey with us</p>

      <Input label="Name" name="name" placeholder="Enter full name" value={form.name} onChange={handleChange} />
      <Input label="Email" name="email" type="email" placeholder="Enter email" value={form.email} onChange={handleChange} />
      <Input label="Password" name="password" type="password" placeholder="Enter password" value={form.password} onChange={handleChange} />
      <Input label="Phone" name="phone" type="number" placeholder="Enter phone" value={form.phone} onChange={handleChange} />
      <Input label="Company Name" name="company" placeholder="Enter company" value={form.company} onChange={handleChange} />

      <label>Are You Agency?</label>
      <select name="agency" value={form.agency} onChange={handleChange} style={{
        width:"100%", padding:12, borderRadius:10, border:"1px solid #ccc", marginBottom:18
      }}>
        <option>No</option>
        <option>Yes</option>
      </select>

      <button
        onClick={handleSubmit}
        style={{
          background: "#7b2ff7",
          padding: 14,
          borderRadius: 10,
          color: "white",
          fontSize: 16,
          fontWeight: "bold",
          border: "none",
          width: "100%",
          cursor: "pointer",
          marginTop: 10
        }}
      >
        Create Account
      </button>

      <Link to="/" style={{ marginTop: 20, display: "block", textAlign: "center", color: "#7b2ff7" }}>
        Back to Home
      </Link>
    </div>
  );
}
