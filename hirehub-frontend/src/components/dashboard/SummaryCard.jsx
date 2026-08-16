export default function SummaryCard({ title, value, subtitle }) {
  return (
    <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-lg hover:scale-105 transition">
      <h3 className="text-gray-400 text-sm uppercase">{title}</h3>
      <p className="text-4xl font-bold mt-2">{value}</p>
      <p className="text-indigo-300 mt-2 text-sm">{subtitle}</p>
    </div>
  );
}