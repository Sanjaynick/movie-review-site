import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "./firebase";

import Login from "./components/pages/Login";
import Signup from "./components/pages/Signup";
import Movies from "./components/pages/Movies";
import MovieDetail from "./components/pages/MovieDetails";

import Navbar from "./components/header/Header";
import Footer from "./components/footer/Footer";

function AppContent() {
  const [user, loading] = useAuthState(auth);
  const location = useLocation();

  if (loading) return <p>Loading...</p>;

  const hideLayout = ["/login", "/signup"].includes(location.pathname);

  return (
    <>
      {!hideLayout && <Navbar />}
      <Routes>
        <Route path="/login" element={!user ? <Login /> : <Navigate to="/movies" />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/movies" element={user ? <Movies /> : <Navigate to="/login" />} />
        <Route path="/movies/:id" element={user ? <MovieDetail /> : <Navigate to="/login" />} />
        <Route path="*" element={<Navigate to={user ? "/movies" : "/login"} />} />
      </Routes>
      {!hideLayout && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
