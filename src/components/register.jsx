import React, { useState } from "react";
import { auth, signInWithGoogle } from "../firebase"; // Assuming signInWithGoogle handles both login and signup
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { useNavigate, Link } from "react-router-dom";
import "./register.css"; // We'll create this CSS file next

const Register = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleGoogleSignUp = async () => {
    try {
      await signInWithGoogle();
      navigate("/notes"); // Navigate to the main app page after successful sign-up
    } catch (error) {
      console.error("Error during Google sign-up:", error);
      alert(error.message);
    }
  };

  const handleEmailRegister = async (e) => {
    e.preventDefault();
    try {
      // Create user with email and password
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      // Update the user's profile with the provided name
      await updateProfile(userCredential.user, {
        displayName: name,
      });

      console.log("User registered and profile updated:", userCredential.user);
      navigate("/notes"); // Navigate to the main app page
    } catch (error) {
      console.error("Error during email registration:", error);
      alert(error.message);
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h1 className="register-title">Create an Account</h1>
        <p className="register-subtitle">Get started today!</p>

        <form onSubmit={handleEmailRegister}>
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password (min. 6 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="register-btn primary">
            Register
          </button>
        </form>

        <p className="or-text">or</p>

        <button className="register-btn google" onClick={handleGoogleSignUp}>
          <img
            src="https://img.icons8.com/color/48/000000/google-logo.png"
            alt="google logo"
          />
          Sign up with Google
        </button>

        <p className="login-link">
          Already have an account? <Link to="/">Sign in</Link>
          {/* Assuming your login route is "/" */}
        </p>
      </div>
    </div>
  );
};

export default Register;
