import { useState } from "react";
import { editJob } from "../../services/recruiterApi";

export default function EditJobModal({ job, onClose, onUpdated }) {
  const [form, setForm] = useState({
    title: job?.title || "",
    description: job?.description || "",
    skills: job?.skills || "",
    location: job?.location || "",
    experience_level: job?.experience_level || "",
    job_type: job?.job_type || "",
    salary: job?.salary || "",
  });

  const handleUpdate = async () => {
    try {
      await editJob(job.id, form);
      alert("Job Updated Successfully");
      await onUpdated();   // VERY IMPORTANT refresh jobs from backend
      onClose();
    } catch (err) {
      console.log(err);
      alert("Failed to update");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
      <div className="w-[760px] bg-slate-900 p-8 rounded-2xl border border-white/10 text-white">
        <h2 className="text-2xl font-bold mb-6">Edit Job Details</h2>

        <div className="grid md:grid-cols-2 gap-4">
          <input value={form.title} onChange={(e)=>setForm({...form,title:e.target.value})} className="p-3 rounded-lg bg-black/30" placeholder="Job Title"/>
          <input value={form.location} onChange={(e)=>setForm({...form,location:e.target.value})} className="p-3 rounded-lg bg-black/30" placeholder="Location"/>
          <input value={form.salary} onChange={(e)=>setForm({...form,salary:e.target.value})} className="p-3 rounded-lg bg-black/30" placeholder="Salary"/>
          <input value={form.job_type} onChange={(e)=>setForm({...form,job_type:e.target.value})} className="p-3 rounded-lg bg-black/30" placeholder="Job Type"/>
          <input value={form.experience_level} onChange={(e)=>setForm({...form,experience_level:e.target.value})} className="p-3 rounded-lg bg-black/30" placeholder="Experience Level"/>
          <input value={form.skills} onChange={(e)=>setForm({...form,skills:e.target.value})} className="p-3 rounded-lg bg-black/30" placeholder="Skills"/>

          <textarea
            value={form.description}
            onChange={(e)=>setForm({...form,description:e.target.value})}
            className="p-3 rounded-lg bg-black/30 md:col-span-2"
            placeholder="Description"
          />
        </div>

        <div className="flex gap-4 mt-6">
          <button onClick={handleUpdate} className="bg-indigo-500 px-5 py-2 rounded-xl">
            Save Changes
          </button>

          <button onClick={onClose} className="bg-gray-600 px-5 py-2 rounded-xl">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}