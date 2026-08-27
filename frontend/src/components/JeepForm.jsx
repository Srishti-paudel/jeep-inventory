import { useState, useEffect } from "react";

const TIRE_OPTIONS = ["New", "Good", "Worn", "Needs Replacement"];
const TIRE_KEYS = [
  { key: "frontLeft", label: "Front Left Tire" },
  { key: "frontRight", label: "Front Right Tire" },
  { key: "rearLeft", label: "Rear Left Tire" },
  { key: "rearRight", label: "Rear Right Tire" },
];

const emptyForm = {
  name: "",
  model: "",
  year: "",
  color: "",
  price: "",
  tires: {
    frontLeft: "New",
    frontRight: "New",
    rearLeft: "New",
    rearRight: "New",
  },
};

export default function JeepForm({ onSubmit, editingJeep, onCancel }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (editingJeep) {
      setForm(editingJeep);
    } else {
      setForm(emptyForm);
    }
  }, [editingJeep]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleTireChange = (key, value) => {
    setForm({ ...form, tires: { ...form.tires, [key]: value } });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm(emptyForm);
  };

  return (
    <form onSubmit={handleSubmit} className="jeep-form">
      <h2>{editingJeep ? "Edit Jeep" : "Add a New Jeep"}</h2>

      <input
        name="name"
        placeholder="Jeep Name (e.g. Wrangler Rubicon)"
        value={form.name}
        onChange={handleChange}
        required
      />
      <input
        name="model"
        placeholder="Model (e.g. Rubicon 4xe)"
        value={form.model}
        onChange={handleChange}
        required
      />
      <input
        name="year"
        type="number"
        placeholder="Year"
        value={form.year}
        onChange={handleChange}
        required
      />
      <input
        name="color"
        placeholder="Color"
        value={form.color}
        onChange={handleChange}
      />
      <input
        name="price"
        type="number"
        placeholder="Price"
        value={form.price}
        onChange={handleChange}
        required
      />

      <h3>Tire Conditions</h3>
      <div className="tire-grid">
        {TIRE_KEYS.map(({ key, label }) => (
          <label key={key}>
            {label}
            <select
              value={form.tires[key]}
              onChange={(e) => handleTireChange(key, e.target.value)}
            >
              {TIRE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>

      <div className="form-actions">
        <button type="submit">{editingJeep ? "Update Jeep" : "Add Jeep"}</button>
        {editingJeep && (
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
