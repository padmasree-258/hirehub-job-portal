import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function RegisterPage() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");

  const handleRegister = async () => {
    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    // 🔥 choose API based on role
    const url =
      role === "recruiter"
        ? "http://127.0.0.1:5000/auth/register-recruiter"
        : "http://127.0.0.1:5000/auth/register-user";

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
          role,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Registration failed");
        return;
      }

      alert("Registered successfully 🚀");
      navigate("/login");

    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white relative overflow-hidden">

      {/* Glow Background */}
      <div className="absolute w-[500px] h-[500px] bg-purple-500/30 blur-3xl rounded-full top-[-120px] left-[-120px]" />
      <div className="absolute w-[400px] h-[400px] bg-blue-500/20 blur-3xl rounded-full bottom-[-120px] right-[-120px]" />

      {/* Card */}
      <div className="relative z-10 w-[90%] max-w-md bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 shadow-2xl">

        <h1 className="text-3xl font-bold text-center mb-2">
          Create Account
        </h1>

        <p className="text-center text-gray-300 text-sm mb-6">
          Join HireHub as Recruiter or Job Seeker
        </p>

        {/* Name */}
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full mb-3 p-3 rounded-lg bg-black/30 border border-white/10 focus:border-indigo-400 outline-none"
        />

        {/* Email */}
        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-3 p-3 rounded-lg bg-black/30 border border-white/10 focus:border-indigo-400 outline-none"
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-5 p-3 rounded-lg bg-black/30 border border-white/10 focus:border-indigo-400 outline-none"
        />

        {/* Role Selection */}
        <p className="text-sm text-gray-300 mb-2">Register as</p>

        <div className="flex gap-3 mb-6">
          <button
            onClick={() => setRole("user")}
            className={`flex-1 py-2 rounded-lg border transition ${
              role === "user"
                ? "bg-indigo-500 border-indigo-500"
                : "border-white/20 hover:bg-white/10"
            }`}
          >
            Job Seeker
          </button>

          <button
            onClick={() => setRole("recruiter")}
            className={`flex-1 py-2 rounded-lg border transition ${
              role === "recruiter"
                ? "bg-indigo-500 border-indigo-500"
                : "border-white/20 hover:bg-white/10"
            }`}
          >
            Recruiter
          </button>
        </div>

        {/* Button */}
        <button
          onClick={handleRegister}
          className="w-full py-3 rounded-lg bg-indigo-500 hover:bg-indigo-600 transition font-semibold"
        >
          Create Account
        </button>

        {/* Login link */}
        <p className="text-center text-gray-400 mt-5 text-sm">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-indigo-400 cursor-pointer hover:underline"
          >
            Login
          </span>
        </p>

      </div>
    </div>
  );
}