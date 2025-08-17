import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  return (
    <footer>
      <div className="footer-container">
        <div className="footer-left">
          <h2>Movies Review</h2>
          <p>© {new Date().getFullYear()} Movies Review. All rights reserved.</p>
        </div>
        <div className="footer-right">
          <h3>Quick Links</h3>
          <ul>
            {/* <li><Link to="/">Home</Link></li>
            <li><Link to="/movies">Movies</Link></li>
            <li><Link to="/recent">Recent Movies</Link></li> */}
            <li><Link to="/signup">Sign Up</Link></li>
            <li><Link to="/login">Login</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
