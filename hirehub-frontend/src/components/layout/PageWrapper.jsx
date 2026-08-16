export default function PageWrapper({ children }) {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white relative">

      {/* Background */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute w-72 h-72 sm:w-96 sm:h-96 lg:w-[500px] lg:h-[500px] bg-purple-500/20 blur-3xl rounded-full top-[-80px] left-[-80px]" />
        <div className="absolute w-64 h-64 sm:w-80 sm:h-80 lg:w-[400px] lg:h-[400px] bg-blue-500/20 blur-3xl rounded-full bottom-[-80px] right-[-80px]" />
      </div>

      {/* Layout */}
      <div className="relative z-10 flex min-h-screen w-full">
        {children}
      </div>

    </div>
  );
}