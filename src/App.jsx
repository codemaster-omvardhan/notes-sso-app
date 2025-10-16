import { useEffect, useState } from "react";
import { auth } from "./firebase";
import Login from "./components/Login";
import Notes from "./components/notes";

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(setUser);
    return unsubscribe;
  }, []);

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      {user ? <Notes user={user} /> : <Login />}
    </div>
  );
}
