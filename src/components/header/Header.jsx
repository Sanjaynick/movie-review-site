import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { auth, db } from "../../firebase";
import { useAuthState } from "react-firebase-hooks/auth";
import { doc, getDoc } from "firebase/firestore";
import "./Header.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [userPopOpen, setUserPopOpen] = useState(false);
  const [user] = useAuthState(auth);
  const [userData, setUserData] = useState(null);
  const navigate = useNavigate();
  const popRef = useRef(); // reference for pop-up

  // Fetch username
  useEffect(() => {
    const fetchUserData = async () => {
      if (user) {
        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) setUserData(docSnap.data());
      }
    };
    fetchUserData();
  }, [user]);

  const handleLogout = async () => {
    await auth.signOut();
    navigate("/login");
  };

  const userInitial = userData ? userData.username.charAt(0).toUpperCase() : "";

  // Close pop-up on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (popRef.current && !popRef.current.contains(e.target)) {
        setUserPopOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [popRef]);

  return (
    <header>
      <nav>
        <h1>
          <Link to="/" className="logo-link">Movies Review</Link>
        </h1>

        {/* Hamburger */}
        <div
          className={`hamburger ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        <ul className={menuOpen ? "active" : ""}>
          {/* <li>
            <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          </li> */}
          {/* <li>
            <Link to="/movies" onClick={() => setMenuOpen(false)}>Movies</Link>
          </li>
          <li>
            <Link to="/recent" onClick={() => setMenuOpen(false)}>Recent Movies</Link>
          </li> */}

          {user && userData ? (
            <li className="user-pop-container" ref={popRef}>
              <button className="user-btn" onClick={() => setUserPopOpen(!userPopOpen)}>
                {userInitial}
              </button>

              {userPopOpen && (
                <div className="user-pop">
                  <p><strong>{userData.username}</strong></p>
                  <p>{user.email}</p>
                  <button onClick={handleLogout}>Logout</button>
                </div>
              )}
            </li>
          ) : (
            <li>
              <Link to="/login">Login</Link>
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
}
