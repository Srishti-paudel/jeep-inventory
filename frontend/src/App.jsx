import { useState, useEffect } from "react";
import JeepForm from "./components/JeepForm.jsx";
import JeepList from "./components/JeepList.jsx";
import { getJeeps, createJeep, updateJeep, deleteJeep } from "./api.js";

export default function App() {
  const [jeeps, setJeeps] = useState([]);
  const [editingJeep, setEditingJeep] = useState(null);
  const [error, setError] = useState("");

  const fetchJeeps = async () => {
    try {
      const res = await getJeeps();
      setJeeps(res.data);
    } catch (err) {
      setError("Could not reach the backend. Is the server running on port 5000?");
    }
  };

  useEffect(() => {
    fetchJeeps();
  }, []);

  const handleSubmit = async (form) => {
    try {
      if (editingJeep) {
        await updateJeep(editingJeep._id, form);
        setEditingJeep(null);
      } else {
        await createJeep(form);
      }
      fetchJeeps();
    } catch (err) {
      setError("Failed to save jeep.");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteJeep(id);
      fetchJeeps();
    } catch (err) {
      setError("Failed to delete jeep.");
    }
  };

  return (
    <div className="app">
      <header>
        <h1>Jeep Inventory Manager</h1>

      </header>

      {error && <div className="error-banner">{error}</div>}

      <JeepForm
        onSubmit={handleSubmit}
        editingJeep={editingJeep}
        onCancel={() => setEditingJeep(null)}
      />

      <JeepList jeeps={jeeps} onEdit={setEditingJeep} onDelete={handleDelete} />
    </div>
  );
}
