import { useEffect, useState } from "react";
import { auth } from "./firebase";
import Login from "./components/login";
import Notes from "./components/notes";
import "./App.css";

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((u) => setUser(u));
    return unsubscribe;
  }, []);

  return (
    <div className="app-container">
      {user ? <Notes user={user} /> : <Login />}
    </div>
  );
}
