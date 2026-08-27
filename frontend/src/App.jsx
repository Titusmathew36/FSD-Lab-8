import { useEffect, useState } from "react";
import axios from "axios";
import SkillForm from "./components/SkillForm";
import SkillList from "./components/SkillList";

function App() {
  const [skills, setSkills] = useState([]);
  const [editingSkill, setEditingSkill] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const API_URL = "/api/skills";

  const getErrorMessage = (err, fallback) =>
    err.response?.data?.message || fallback;

  const fetchSkills = async () => {
    try {
      setIsLoading(true);
      setError("");
      const res = await axios.get(API_URL);
      setSkills(res.data);
    } catch (err) {
      setError(getErrorMessage(err, "Could not load skill listings. Make sure the backend is running on port 5000."));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSkills();
  }, []);

  const addSkill = async (data) => {
    try {
      await axios.post(API_URL, data);
      await fetchSkills();
      return true;
    } catch (err) {
      setError(getErrorMessage(err, "Could not add skill listing."));
      return false;
    }
  };

  const updateSkill = async (data) => {
    try {
      await axios.put(`${API_URL}/${editingSkill._id}`, data);
      setEditingSkill(null);
      await fetchSkills();
      return true;
    } catch (err) {
      setError(getErrorMessage(err, "Could not update skill listing."));
      return false;
    }
  };

  const deleteSkill = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      await fetchSkills();
    } catch (err) {
      setError(getErrorMessage(err, "Could not delete skill listing."));
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <header className="bg-ink">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-5">
          <h1 className="font-display text-2xl tracking-tight text-white">
            SKILL<span className="text-lime">XCHANGE</span>
          </h1>
          <nav className="hidden gap-6 font-mono text-xs uppercase tracking-widest text-gray-400 sm:flex">
            <a href="#post" className="text-lime">Post a Skill</a>
            <a href="#listings" className="hover:text-white">Listings</a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-10">
        {error && (
          <div role="alert" className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 font-mono text-sm text-red-700">
            {error}
          </div>
        )}
        <section id="post">
          <h2 className="font-display text-3xl uppercase">
            {editingSkill ? "Edit Skill Listing" : "Post a Skill"}
          </h2>
          <p className="mt-1 mb-6 font-mono text-xs uppercase tracking-wide text-gray-500">
            Say what you can teach and what you want to learn
          </p>
          <div className="rounded-lg border border-stone-200 bg-cream p-6">
            <SkillForm
              onAdd={addSkill}
              onUpdate={updateSkill}
              editingSkill={editingSkill}
              onCancel={() => setEditingSkill(null)}
            />
          </div>
        </section>

        <section id="listings" className="mt-14">
          <h2 className="font-display text-3xl uppercase">Skill Listings</h2>
          <p className="mt-1 mb-6 font-mono text-xs uppercase tracking-wide text-gray-500">
            Browse what people are offering right now
          </p>
          <SkillList
            skills={skills}
            onEdit={setEditingSkill}
            onDelete={deleteSkill}
            isLoading={isLoading}
          />
        </section>
      </main>
    </div>
  );
}

export default App;
