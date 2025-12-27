import { Link } from "react-router-dom";
import { useState } from "react";
import Button from "../components/Button";
<Button text="Login" />

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#fff",
      padding: 40,
      display: "flex",
      flexDirection: "column",
      justifyContent: "flex-start"
    }}>
      <h2 style={{ fontWeight: "bold", marginBottom: 10 }}>Signin to your PopX account</h2>
      <p style={{ color: "#777", marginBottom: 30 }}>
        Fill your details and continue
      </p>

      <label>Email Address</label>
      <input
        type="email"
        placeholder="Enter email address"
        style={inputStyle}
      />

      <label>Password</label>
      <div style={{ position: "relative" }}>
        <input
          type={showPassword ? "text" : "password"}
          placeholder="Enter password"
          style={{ ...inputStyle, width: "100%" }}
        />
        <span
          onClick={() => setShowPassword(!showPassword)}
          style={{
            position: "absolute",
            right: 10,
            top: 12,
            cursor: "pointer",
            color: "#7B2FF7",
            fontWeight: "bold"
          }}
        >
          {showPassword ? "Hide" : "Show"}
        </span>
      </div>

      <button style={buttonStyle}>
        Login
      </button>

      <Link
        to="/signup"
        style={{
          marginTop: 15,
          textAlign: "center",
          color: "#7B2FF7",
          fontWeight: "bold"
        }}
      >
        Create New Account
      </Link>

      <Link
        to="/"
        style={{
          marginTop: 8,
          textAlign: "center",
          color: "#777"
        }}
      >
        Back to Home
      </Link>
    </div>
  );
}

const inputStyle = {
  padding: 12,
  marginBottom: 18,
  borderRadius: 10,
  border: "1px solid #ccc",
  fontSize: 15
};

const buttonStyle = {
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
};
