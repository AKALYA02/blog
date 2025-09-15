import { Link } from "react-router-dom";
export default function Navbar() {
  return (
    <header style={{ background: "#3b6b98ff", padding: "12px" }}>
      <nav style={{ display: "flex", justifyContent: "center", gap: "25px" }}>
        <Link to="/" style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}>Home</Link>
        <Link to="/add" style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}>Add Blog</Link>
      </nav>
    </header>
  );
}
