import { signInWithGoogle } from "../firebase";

export default function Login() {
  return (
    <div className="text-center bg-white p-8 rounded-xl shadow-md">
      <h1 className="text-2xl mb-6 font-bold text-gray-700">Welcome to Notes App</h1>
      <button
        onClick={signInWithGoogle}
        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
      >
        Sign in with Google
      </button>
    </div>
  );
}
