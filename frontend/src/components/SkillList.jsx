function SkillList({ skills, onEdit, onDelete, isLoading }) {
  if (isLoading) {
    return (
      <div className="rounded-lg border border-stone-200 bg-cream p-8 text-center">
        <p className="font-mono text-sm uppercase tracking-wide text-gray-500">Loading skill listings…</p>
      </div>
    );
  }

  if (skills.length === 0) {
    return (
      <div className="rounded-lg border border-stone-200 bg-cream p-8 text-center">
        <p className="font-mono text-sm uppercase tracking-wide text-gray-500">
          No skill listings yet. Be the first to post one.
        </p>
      </div>
    );
  }

  const thClass = "border-r border-stone-200 px-3 py-3 text-left font-mono text-xs uppercase tracking-wide text-gray-600";
  const tdClass = "border-r border-stone-200 px-3 py-3 font-mono text-sm";
  const badgeClass = "inline-block rounded border border-stone-300 bg-white px-2 py-0.5 font-mono text-xs uppercase";

  return (
    <div className="overflow-x-auto rounded-lg border border-stone-200">
      <table className="w-full border-collapse bg-white">
        <thead>
          <tr className="border-b border-stone-200 bg-cream">
            <th className={thClass}>Full Name</th>
            <th className={thClass}>Email</th>
            <th className={thClass}>Skill Offered</th>
            <th className={thClass}>Skill Wanted</th>
            <th className={thClass}>Category</th>
            <th className={thClass}>Level</th>
            <th className={thClass}>Available From</th>
            <th className="px-3 py-3 text-left font-mono text-xs uppercase tracking-wide text-gray-600">Actions</th>
          </tr>
        </thead>
        <tbody>
          {skills.map((skill) => (
            <tr key={skill._id} className="border-b border-stone-100">
              <td className={tdClass}>{skill.fullName}</td>
              <td className={tdClass}>{skill.email}</td>
              <td className={tdClass}>{skill.skillOffered}</td>
              <td className={tdClass}>{skill.skillWanted}</td>
              <td className={tdClass}>
                <span className={badgeClass}>{skill.category}</span>
              </td>
              <td className={tdClass}>
                <span className={badgeClass}>{skill.experienceLevel}</span>
              </td>
              <td className={tdClass}>
                {new Date(skill.availableFrom).toLocaleDateString()}
              </td>
              <td className="px-3 py-3 font-mono text-sm">
                <button
                  onClick={() => onEdit(skill)}
                  className="mr-3 text-ink underline hover:text-lime"
                >
                  Edit
                </button>
                <button
                  onClick={() => {
                    if (window.confirm("Are you sure you want to delete this listing?")) {
                      onDelete(skill._id);
                    }
                  }}
                  className="text-red-600 underline hover:text-red-800"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default SkillList;
