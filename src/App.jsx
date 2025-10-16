import { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom"; // Import routing components
import { auth } from "./firebase";
import Login from "./components/login";
import Register from "./components/register"; // Import the new Register component
import Notes from "./components/notes";
import "./App.css";

export default function App() {
  const [user, setUser] = useState(null);
  // Add a loading state to prevent flickering between pages on refresh
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((u) => {
      setUser(u);
      setLoading(false); // Set loading to false after checking auth status
    });
    return unsubscribe; // Cleanup subscription on unmount
  }, []);

  // Show a loading message while Firebase checks authentication
  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="app-container">
      <Routes>
        {/* Route for the Login page */}
        <Route path="/" element={<Login />} />

        {/* Route for the Register page */}
        <Route path="/register" element={<Register />} />

        {/* This is a "Protected Route" for the Notes page */}
        <Route
          path="/notes"
          element={user ? <Notes user={user} /> : <Navigate to="/" />}
        />
      </Routes>
    </div>
  );
}
