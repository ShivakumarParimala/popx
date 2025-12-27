import { Link } from "react-router-dom";

export default function Header() {
  return (
    <div style={{
      display:"flex",
      justifyContent:"space-between",
      alignItems:"center",
      padding:"10px 20px",
      background:"#7b2ff7",
      color:"white"
    }}>
      <h2>PopX</h2>
      <div>
        <Link to="/" style={{ color:"white", marginRight:15 }}>Home</Link>
        <Link to="/login" style={{ color:"white" }}>Login</Link>
      </div>
    </div>
  );
}
