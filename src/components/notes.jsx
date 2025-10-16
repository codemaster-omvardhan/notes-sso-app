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
    <div className="w-full max-w-md bg-white p-6 rounded-lg shadow">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Hi, {user.displayName}</h2>
        <button
          onClick={logout}
          className="text-sm bg-red-500 text-white px-3 py-1 rounded-md"
        >
          Logout
        </button>
      </div>

      <div className="flex gap-2 mb-4">
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Write a note..."
          className="flex-1 border rounded px-3 py-2"
        />
        <button
          onClick={addNote}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Add
        </button>
      </div>

      <ul>
        {notes.map((n) => (
          <li
            key={n.id}
            className="flex justify-between items-center bg-gray-100 p-2 my-2 rounded"
          >
            {n.text}
            <button
              onClick={() => deleteNote(n.id)}
              className="text-red-500 text-sm"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
