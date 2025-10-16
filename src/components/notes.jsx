import { useEffect, useState } from "react";
import { db, logout } from "../firebase";
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  query,
  onSnapshot,
  where,
} from "firebase/firestore";
import "./notes.css";

export default function Notes({ user }) {
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);

  const notesRef = collection(db, "notes");

  useEffect(() => {
    const q = query(notesRef, where("uid", "==", user.uid));
    const unsub = onSnapshot(q, (snapshot) =>
      setNotes(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })))
    );
    return unsub;
  }, [user.uid]);

  const addNote = async () => {
    if (note.trim()) {
      await addDoc(notesRef, {
        uid: user.uid,
        text: note,
        createdAt: new Date(),
      });
      setNote("");
    }
  };

  const deleteNote = async (id) => await deleteDoc(doc(db, "notes", id));

  return (
    <div className="notes-container">
      <div className="notes-card">
        <div className="notes-header">
          <h2>Hi, {user.displayName || user.email}</h2>
          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        </div>

        <div className="add-note">
          <input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Write a note..."
          />
          <button onClick={addNote}>Add</button>
        </div>

        <ul className="notes-list">
          {notes.map((n) => (
            <li key={n.id}>
              {n.text}
              <button onClick={() => deleteNote(n.id)}>Delete</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
