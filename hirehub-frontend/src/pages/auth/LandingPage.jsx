import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white overflow-hidden relative">

      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute w-[500px] h-[500px] bg-purple-500/30 blur-3xl rounded-full top-[-100px] left-[-100px]" />
        <div className="absolute w-[400px] h-[400px] bg-blue-500/20 blur-3xl rounded-full bottom-[-120px] right-[-100px]" />
      </div>

      {/* Navbar */}
      <header className="relative z-10 flex justify-between items-center px-10 py-6">
        <h1 className="text-2xl font-bold tracking-wide">HireHub</h1>

        <div className="space-x-4">
          <button
            onClick={() => navigate("/login")}
            className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition"
          >
            Login
          </button>

          <button
            onClick={() => navigate("/register")}
            className="px-4 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-600 transition"
          >
            Get Started
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 flex flex-col items-center justify-center text-center px-6 mt-20">

        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
          Find Talent. Hire Smart.
        </h1>

        <p className="mt-6 text-gray-300 max-w-2xl text-lg">
          A modern job portal connecting recruiters and job seekers seamlessly
          with AI-powered matching and smart hiring tools.
        </p>

        <div className="mt-8 flex gap-4">
          <button
            onClick={() => navigate("/jobs")}
            className="px-6 py-3 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-white"
          >
            Explore Jobs
          </button>

          <button
            onClick={() => navigate("/post-job")}
            className="px-6 py-3 rounded-lg border border-white/30 hover:bg-white/10"
          >
            Post a Job
          </button>
        </div>
      </main>

      {/* Features */}
      <section className="relative z-10 mt-32 grid md:grid-cols-3 gap-8 px-10">

        <div className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10">
          <h3 className="text-xl font-semibold">Smart Matching</h3>
          <p className="text-gray-300 mt-2">
            AI recommends best candidates instantly.
          </p>
        </div>

        <div className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10">
          <h3 className="text-xl font-semibold">Fast Hiring</h3>
          <p className="text-gray-300 mt-2">
            Reduce hiring time with streamlined workflow.
          </p>
        </div>

        <div className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10">
          <h3 className="text-xl font-semibold">Secure Platform</h3>
          <p className="text-gray-300 mt-2">
            JWT secured roles and encrypted data.
          </p>
        </div>

      </section>

      {/* Footer */}
      <footer className="relative z-10 text-center text-gray-400 mt-20 py-10">
        © 2026 HireHub. Built for modern recruitment.
      </footer>

    </div>
  );
}