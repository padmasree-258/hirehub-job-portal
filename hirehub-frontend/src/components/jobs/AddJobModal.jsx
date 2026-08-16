import { useState } from "react";
import { addJob } from "../../services/recruiterApi";

export default function AddJobModal({ onClose, onAdded }) {
  const [form, setForm] = useState({
    job_title: "",
    description: "",
    skills_required: "",
    salary: "",
    location: "",
  });

  const handleAddJob = async () => {
    try {
      await addJob(form);
      alert("Job Added Successfully");
      onAdded();
      onClose();
    } catch (err) {
      console.log(err);
      alert("Failed to add job");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
      <div className="w-[650px] bg-slate-900 p-8 rounded-2xl border border-white/10 text-white">
        <h2 className="text-2xl font-bold mb-6">Create New Job</h2>

        <div className="grid md:grid-cols-2 gap-4">
          <input
            placeholder="Job Title"
            onChange={(e) => setForm({ ...form, job_title: e.target.value })}
            className="p-3 rounded-lg bg-black/30"
          />

          <input
            placeholder="Location"
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            className="p-3 rounded-lg bg-black/30"
          />

          <input
            placeholder="Salary"
            onChange={(e) => setForm({ ...form, salary: e.target.value })}
            className="p-3 rounded-lg bg-black/30"
          />

          <input
            placeholder="Skills Required"
            onChange={(e) =>
              setForm({ ...form, skills_required: e.target.value })
            }
            className="p-3 rounded-lg bg-black/30"
          />

          <textarea
            placeholder="Description"
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="p-3 rounded-lg bg-black/30 md:col-span-2"
          />
        </div>

        <div className="flex gap-4 mt-6">
          <button
            onClick={handleAddJob}
            className="bg-indigo-500 px-5 py-2 rounded-xl"
          >
            Add Job
          </button>

          <button
            onClick={onClose}
            className="bg-gray-600 px-5 py-2 rounded-xl"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}