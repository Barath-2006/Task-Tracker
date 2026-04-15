import { Link } from "react-router-dom";
import { Navbar } from "../component/Navbar";
import { Footer } from "../component/Footer";
import "./Home.css";

export const Home = () => {
  const isLoggedIn = !!localStorage.getItem("user");

  return (
    <div>
      <Navbar isLoggedIn={isLoggedIn} />

      <div className="home-container">
        <h1 className="home-title">Welcome to Task Manager 🚀</h1>
        <p className="home-subtitle">
          Organize your tasks efficiently and boost your productivity.
        </p>

        <Link to={isLoggedIn ? "/tasks" : "/login"}>
          <button className="start-btn">Get Started</button>
        </Link>

        <div className="features">
          <div className="feature-card">
            <h3>➕ Add Tasks</h3>
            <p>Create tasks easily with details.</p>
          </div>

          <div className="feature-card">
            <h3>✏️ Edit Tasks</h3>
            <p>Update tasks anytime.</p>
          </div>

          <div className="feature-card">
            <h3>✅ Complete</h3>
            <p>Mark tasks as done.</p>
          </div>

          <div className="feature-card">
            <h3>🗑 Delete</h3>
            <p>Remove tasks easily.</p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};