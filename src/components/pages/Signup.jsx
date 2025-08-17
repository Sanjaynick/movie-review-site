import { useState } from "react";
import { Link } from "react-router-dom";
import { auth, db } from "../../firebase";
import { createUserWithEmailAndPassword, sendEmailVerification } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import "./Pages.css";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [username, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [emailSent, setEmailSent] = useState(false); 

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);

      await sendEmailVerification(userCredential.user);

      await setDoc(doc(db, "users", userCredential.user.uid), {
        email,
        username,
        createdAt: new Date(),
      });

      setEmailSent(true); 
    } catch (error) {
      alert(error.message);
    }
  };

  return (

    <>

     <header>
      <nav>
        <h1>
          Movies Review
        </h1>

      </nav>
    </header>


    <div className="signup-container">
      {emailSent ? (
        <div className="verification-message">
          <h2>Verify Your Email</h2>
          <p>
            A verification link has been sent to <strong>{email}</strong>. 
            Please check your inbox and verify your email before logging in.
          </p>
          <p>
            Already verified? <Link to="/login">Go to Login</Link>
          </p>
        </div>
      ) : (
        <form onSubmit={handleSignup}>
          <h2>Signup</h2>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="User Name"
            value={username}
            onChange={(e) => setUserName(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Signup</button>
          <p>
            Already have an account? <Link to="/login">Log in</Link>
          </p>
        </form>
      )}
    </div>
    </>
  );
}
