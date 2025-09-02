import { Link } from "react-router-dom";
import { useauth } from "../context/AuthContxt";
import { useState } from "react";
import "../css/Navbar.css";

export default function Navbar() {
  const { user, logout } = useauth();
  const [open, setOpen] = useState(false);

  return (
    <div className="navbar">
      {/* Left Side Links */}
      <div className="nav-left">
        {user ? (
          <>
            {user.recruiter ? (
              <Link to="/job">Posted Jobs</Link>
            ) : (
              <Link to="/viewJob">Saved Jobs</Link>
            )}
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">SignUp</Link>
            <Link to="/backhodi">Surprise</Link>
          </>
        )}
      </div>

      {/* Right Side Profile */}
      {user && (
        <div className="nav-right">
          <button
            className="profile-btn"
            onClick={() => setOpen((prev) => !prev)}
          >
            ☰ Profile
          </button>
          <div className={`profile-menu ${open ? "active" : ""}`}>
            <span>{user?.name}</span>
            <button onClick={logout}>Logout</button>
          </div>
        </div>
      )}
    </div>
  );
}
