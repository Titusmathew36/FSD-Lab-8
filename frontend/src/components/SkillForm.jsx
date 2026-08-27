import { useEffect, useState } from "react";

function SkillForm({ onAdd, onUpdate, editingSkill, onCancel }) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    skillOffered: "",
    skillWanted: "",
    category: "Technology",
    experienceLevel: "Beginner",
    availableFrom: ""
  });

  useEffect(() => {
    if (editingSkill) {
      setFormData({
        fullName: editingSkill.fullName,
        email: editingSkill.email,
        skillOffered: editingSkill.skillOffered,
        skillWanted: editingSkill.skillWanted,
        category: editingSkill.category,
        experienceLevel: editingSkill.experienceLevel,
        availableFrom: editingSkill.availableFrom?.substring(0, 10)
      });
    }
  }, [editingSkill]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const resetForm = () => {
    setFormData({
      fullName: "",
      email: "",
      skillOffered: "",
      skillWanted: "",
      category: "Technology",
      experienceLevel: "Beginner",
      availableFrom: ""
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const today = new Date().toISOString().split("T")[0];

    if (formData.availableFrom < today) {
      alert("Please select today or a future date.");
      return;
    }

    if (editingSkill) {
      const wasUpdated = await onUpdate(formData);
      if (wasUpdated) resetForm();
    } else {
      const wasAdded = await onAdd(formData);
      if (wasAdded) resetForm();
    }
  };

  const labelClass =
    "mb-1 block font-mono text-xs uppercase tracking-wide text-gray-600";

  const inputClass =
    "w-full rounded border border-stone-300 bg-white px-3 py-2 outline-none focus:border-ink";

  const today = new Date().toISOString().split("T")[0];

  return (
    <form onSubmit={handleSubmit} className="space-y-4">

      <div>
        <label className={labelClass}>
          Full Name
        </label>

        <input
          type="text"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          placeholder="Enter your full name"
          required
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass}>
          Email
        </label>

        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email"
          required
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass}>
          Skill Offered
        </label>

        <input
          type="text"
          name="skillOffered"
          value={formData.skillOffered}
          onChange={handleChange}
          placeholder="Example: Guitar Lessons"
          required
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass}>
          Skill Wanted
        </label>

        <input
          type="text"
          name="skillWanted"
          value={formData.skillWanted}
          onChange={handleChange}
          placeholder="Example: Spanish Lessons"
          required
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass}>
          Category
        </label>

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          className={inputClass + " bg-white"}
        >
          <option value="Technology">Technology</option>
          <option value="Design">Design</option>
          <option value="Music">Music</option>
          <option value="Language">Language</option>
          <option value="Business">Business</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div>
        <label className={labelClass}>
          Experience Level
        </label>

        <select
          name="experienceLevel"
          value={formData.experienceLevel}
          onChange={handleChange}
          className={inputClass + " bg-white"}
        >
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Expert">Expert</option>
        </select>
      </div>

      <div>
        <label className={labelClass}>
          Available From
        </label>

        <input
          type="date"
          name="availableFrom"
          value={formData.availableFrom}
          onChange={handleChange}
          min={today}
          required
          className={inputClass}
        />
      </div>

      <div className="flex gap-3 pt-2">

        <button
          type="submit"
          className="rounded-full bg-lime px-6 py-2 font-mono text-xs font-bold uppercase tracking-wide text-ink hover:bg-yellow-300"
        >
          {editingSkill ? "Update Listing" : "Add Listing"}
        </button>

        {editingSkill && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-full border border-ink px-6 py-2 font-mono text-xs uppercase tracking-wide text-ink hover:bg-ink hover:text-white"
          >
            Cancel
          </button>
        )}

      </div>

    </form>
  );
}

export default SkillForm;
