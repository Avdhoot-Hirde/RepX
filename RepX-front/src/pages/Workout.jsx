import React, { useEffect, useState } from "react";
import api from "../api/axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from "recharts";

// 🔸 Subcomponent for each workout entry
function EntryRow({ entry, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [local, setLocal] = useState(entry);
  useEffect(() => setLocal(entry), [entry]);

  if (!editing)
    return (
      <div className="flex justify-between items-center py-2 border-b border-gray-800">
        <div>
          <div className="font-bold text-white">{entry.name}</div>
          <div className="text-xs text-gray-400">
            sets: {entry.sets} | reps: {entry.reps} | weight: {entry.weight}kg
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <button
            className="px-2 py-1 text-xs bg-gray-700 rounded hover:bg-gray-600 transition-all"
            onClick={() => setEditing(true)}
          >
            Edit
          </button>
          <button
            className="px-2 py-1 text-xs bg-red-700 hover:bg-red-600 rounded transition-all"
            onClick={() => onDelete(entry._id)}
          >
            Delete
          </button>
        </div>
      </div>
    );

  // 🔹 Editing mode
  return (
    <div className="flex justify-between items-start py-2 border-b border-gray-800">
      <div className="w-2/3 space-y-1">
        <input
          className="w-full p-1 bg-black border border-gray-700 rounded text-sm text-white"
          value={local.name}
          onChange={(e) => setLocal({ ...local, name: e.target.value })}
        />
        <div className="flex gap-1">
          <input
            className="p-1 bg-black border border-gray-700 rounded text-sm text-white"
            style={{ width: "33%" }}
            type="number"
            value={local.sets}
            onChange={(e) => setLocal({ ...local, sets: e.target.value })}
          />
          <input
            className="p-1 bg-black border border-gray-700 rounded text-sm text-white"
            style={{ width: "33%" }}
            type="number"
            value={local.reps}
            onChange={(e) => setLocal({ ...local, reps: e.target.value })}
          />
          <input
            className="p-1 bg-black border border-gray-700 rounded text-sm text-white"
            style={{ width: "33%" }}
            type="number"
            value={local.weight}
            onChange={(e) => setLocal({ ...local, weight: e.target.value })}
          />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <button
          className="px-2 py-1 text-xs bg-gradient-to-r from-orange-500 to-red-600 rounded hover:opacity-90 transition-all"
          onClick={() => {
            onUpdate(entry._id, {
              ...local,
              sets: Number(local.sets),
              reps: Number(local.reps),
              weight: Number(local.weight),
            });
            setEditing(false);
          }}
        >
          Save
        </button>
        <button
          className="px-2 py-1 text-xs bg-gray-700 hover:bg-gray-600 rounded transition-all"
          onClick={() => setEditing(false)}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default function Workout() {
  const [form, setForm] = useState({ name: "", sets: "", reps: "", weight: "" });
  const [entries, setEntries] = useState([]);
  const [graph, setGraph] = useState([]);
  const [field, setField] = useState("sets");
  const [loading, setLoading] = useState(false);

  // Load workouts on mount
  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    try {
      setLoading(true);
      const [listRes, graphRes] = await Promise.all([
        api.get("/workouts", { withCredentials: true }),
        api.get("/workouts/graph", { withCredentials: true }),
      ]);
      setEntries(listRes.data || []);
      setGraph(graphRes.data || []);
    } catch (err) {
      console.error("Failed to load workouts:", err);
      alert("Error loading workouts. Please log in again.");
    } finally {
      setLoading(false);
    }
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (!form.name || !form.sets || !form.reps || !form.weight) {
      alert("Please fill in all fields.");
      return;
    }

    try {
      const res = await api.post(
        "/workouts",
        {
          ...form,
          sets: Number(form.sets),
          reps: Number(form.reps),
          weight: Number(form.weight),
        },
        { withCredentials: true }
      );
      setEntries((s) => [res.data, ...s]);
      setForm({ name: "", sets: "", reps: "", weight: "" });

      const g = await api.get("/workouts/graph", { withCredentials: true });
      setGraph(g.data);
    } catch (err) {
      console.error("Create failed:", err);
      alert("Failed to add workout.");
    }
  };

  const updateEntry = async (id, payload) => {
    try {
      await api.put(`/workouts/${id}`, payload, { withCredentials: true });
      await load();
    } catch (err) {
      console.error("Update failed:", err);
      alert("Failed to update workout.");
    }
  };

  const deleteEntry = async (id) => {
    if (!window.confirm("Are you sure you want to delete this workout?")) return;
    try {
      await api.delete(`/workouts/${id}`, { withCredentials: true });
      setEntries((prev) => prev.filter((e) => e._id !== id));
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete workout.");
    }
  };

  return (
    <div className="text-gray-300">
      {/* 🔸 Add Workout Form */}
      <form className="grid grid-cols-2 gap-2 mb-4" onSubmit={submit}>
        <input
          className="p-2 bg-black border border-gray-700 rounded text-sm text-white"
          placeholder="Exercise Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          className="p-2 bg-black border border-gray-700 rounded text-sm text-white"
          placeholder="Sets"
          type="number"
          value={form.sets}
          onChange={(e) => setForm({ ...form, sets: e.target.value })}
        />
        <input
          className="p-2 bg-black border border-gray-700 rounded text-sm text-white"
          placeholder="Reps"
          type="number"
          value={form.reps}
          onChange={(e) => setForm({ ...form, reps: e.target.value })}
        />
        <input
          className="p-2 bg-black border border-gray-700 rounded text-sm text-white"
          placeholder="Weight (kg)"
          type="number"
          value={form.weight}
          onChange={(e) => setForm({ ...form, weight: e.target.value })}
        />
        <div className="col-span-2 text-right">
          <button
            className="px-3 py-2 text-sm bg-gradient-to-r from-orange-500 to-red-600 rounded hover:opacity-90 transition-all"
            disabled={loading}
          >
            {loading ? "Saving..." : "Add Workout"}
          </button>
        </div>
      </form>

      {/* 🔸 Layout: Workout List + Graph */}
      <div className="mt-4 flex flex-col lg:flex-row gap-4">
        {/* 🏋️ Workout List */}
        <div className="lg:w-1/2 bg-gray-900 rounded p-3 border border-gray-800 max-h-[400px] overflow-y-auto">
          {entries.length === 0 ? (
            <p className="text-gray-500 text-sm text-center py-10">
              No workouts added yet.
            </p>
          ) : (
            entries.map((en) => (
              <EntryRow
                key={en._id}
                entry={en}
                onUpdate={updateEntry}
                onDelete={deleteEntry}
              />
            ))
          )}
        </div>

        {/* 📊 Workout Graph */}
        <div className="lg:w-1/2 bg-gray-900 rounded p-3 border border-gray-800">
          <div className="flex items-center gap-2 mb-3">
            <label className="text-sm">Compare:</label>
            <select
              className="p-1 bg-black border border-gray-700 rounded text-sm"
              value={field}
              onChange={(e) => setField(e.target.value)}
            >
              <option value="sets">Sets</option>
              <option value="reps">Reps</option>
              <option value="weight">Weight</option>
            </select>
          </div>

          <div className="overflow-hidden flex justify-center">
            <div className="scale-90 origin-top -ml-2">
              <LineChart width={360} height={230} data={graph}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="time" stroke="#aaa" />
                <YAxis stroke="#aaa" />
                <Tooltip contentStyle={{ backgroundColor: "#111", border: "1px solid #333" }} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey={field}
                  stroke="#FF6F00"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                />
              </LineChart>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
