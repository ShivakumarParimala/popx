import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div style={{background: "#7b2ff7",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      color: "white",
      textAlign: "center",
      padding: 20
       }}>
      <h1 style={{ fontSize: 34, fontWeight: "bold" }}>Welcome to PopX</h1>
      <p  style={{ maxWidth: 300, marginBottom: 40 }}>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

      <Link to="/signup">
        <button style={{
          width: 280,
          padding: "15px 20px",
          borderRadius: 10,
          border: "none",
          background: "#fff",
          color: "#7b2ff7",
          fontSize: 16,
          fontWeight: 600,
          marginBottom: 15,
          cursor: "pointer"
         }} >Create Account</button>
      </Link>
      {/* <br /><br /> */}


      <Link to="/login">
        <button  style={{
          width: 280,
          padding: "15px 20px",
          borderRadius: 10,
          border: "1px solid white",
          background: "transparent",
          color: "white",
          fontSize: 16,
          fontWeight: 600,
          cursor: "pointer"
        }}>Already Registered? Login</button>
      </Link>
    </div>
  );
}
