import { Link } from "react-router-dom";
import "./Navbar.css"; // or wherever your navbar styles are

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2>Student Management</h2>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/register">Student Registration</Link>
        <Link to="/students">Fetch Students</Link>
      </div>
    </nav>
  );
}
