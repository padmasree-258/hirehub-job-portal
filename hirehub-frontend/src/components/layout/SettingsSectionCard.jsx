import { Pencil, Save, X } from "lucide-react";

export default function SettingsSectionCard({
  title,
  editing,
  setEditing,
  Input,
  fields,
  onSave,
  onCancel,
}) {
  return (
    <div className="bg-white/5 p-6 rounded-xl mb-6">
      
      {/* HEADER */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-semibold">{title}</h2>

        {!editing && (
          <button
            onClick={() => setEditing(true)}
            className="p-2 bg-indigo-500/20 hover:bg-indigo-500/30 rounded-lg transition"
          >
            <Pencil size={18} />
          </button>
        )}
      </div>

      {/* INPUT GRID */}
      <div className="grid grid-cols-2 gap-4">
        {fields.map((field, index) => (
          <Input
            key={index}
            label={field.label}
            value={field.value}
            editable={editing}
            type={field.type || "text"}
            onChange={field.onChange}
          />
        ))}
      </div>

      {/* ACTION BUTTONS */}
      {editing && (
        <div className="flex justify-end gap-3 mt-4">
          <button
            onClick={onCancel}
            className="px-5 py-2 bg-white/10 rounded-lg flex items-center gap-2 hover:bg-white/20"
          >
            <X size={16} /> Cancel
          </button>

          <button
            onClick={onSave}
            className="px-5 py-2 bg-indigo-500 rounded-lg flex items-center gap-2 hover:bg-indigo-600"
          >
            <Save size={16} /> Save
          </button>
        </div>
      )}
    </div>
  );
}