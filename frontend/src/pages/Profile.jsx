import React, { useEffect, useState } from "react";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [edit, setEdit] = useState(false);
  const [form, setForm] = useState({ email: "", phone: "", dob: "" });

  // Fetch Profile
  useEffect(() => {
    async function fetchProfile() {
      setLoading(true);
      try {
        const res = await fetch(
          `${import.meta.env.VITE_API_URL}/api/auth/profile`,
          { credentials: "include" }
        );

        // If backend returns HTML, this crashes — so check first
        const text = await res.text();
        try {
          var data = JSON.parse(text);
        } catch (e) {
          throw new Error("Server returned invalid JSON.");
        }

        if (!res.ok) throw new Error(data.error || "Failed to fetch profile");

        setUser(data);
        setForm({
          email: data.email || "",
          phone: data.phone || "",
          dob: data.dob ? data.dob.substring(0, 10) : "",
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchProfile();
  }, []);

  // Save Profile
  async function handleSave() {
    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/auth/profile`,
        {
          method: "PUT",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update profile");

      setUser(data.user);
      setEdit(false);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) return <div className="p-10 text-xl">Loading profile...</div>;
  if (error) return <div className="p-10 text-red-600">{error}</div>;

  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg border border-blue-100">

        {/* HEADER */}
        <h2 className="text-3xl font-bold text-blue-700 mb-6 text-center">
          Welcome, {user.username}
        </h2>

        {/* FORM */}
        <div className="space-y-4">
          <div>
            <label className="font-medium">Email</label>
            <input
              disabled={!edit}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className={`w-full p-3 rounded-xl mt-1 border ${
                edit ? "border-blue-500" : "bg-gray-100"
              }`}
            />
          </div>

          <div>
            <label className="font-medium">Phone</label>
            <input
              disabled={!edit}
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className={`w-full p-3 rounded-xl mt-1 border ${
                edit ? "border-blue-500" : "bg-gray-100"
              }`}
            />
          </div>

          <div>
            <label className="font-medium">Date of Birth</label>
            <input
              type="date"
              disabled={!edit}
              value={form.dob}
              onChange={(e) => setForm({ ...form, dob: e.target.value })}
              className={`w-full p-3 rounded-xl mt-1 border ${
                edit ? "border-blue-500" : "bg-gray-100"
              }`}
            />
          </div>
        </div>

        {/* BUTTONS */}
        <div className="mt-6 flex justify-between">
          {edit ? (
            <button
              onClick={handleSave}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl shadow-md"
            >
              Save
            </button>
          ) : (
            <button
              onClick={() => setEdit(true)}
              className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-xl shadow-md"
            >
              Edit
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
