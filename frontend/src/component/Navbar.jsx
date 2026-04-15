import { Link } from "react-router-dom";
import "./Navbar.css";

export const Navbar = ({ isLoggedIn }) => {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <nav className="navbar">
      <h2 className="logo">TaskTracker</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>

        {isLoggedIn && <Link to="/tasks">Tasks</Link>}

        {!isLoggedIn ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        ) : (
          <>
            <span className="user">{user?.username}</span>
            <button
              className="logout-btn"
              onClick={() => {
                localStorage.removeItem("user");
                window.location.href = "/";
              }}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};