import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ user, children }) {
  if (!user) {
    return <Navigate to="/login" />;
  }

  if (!user.emailVerified) {

    alert("Please verify your email before accessing this page.");
    return <Navigate to="/login" />;
  }

  return children;
}
