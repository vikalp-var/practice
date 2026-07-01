import { useState } from "react";

const options = [
  { id: 1, label: "JavaScript" },
  { id: 2, label: "TypeScript" },
  { id: 3, label: "Python" },
  { id: 4, label: "Java" },
  { id: 5, label: "Go" },
  { id: 6, label: "Rust" },
  { id: 7, label: "C++" },
  { id: 8, label: "Ruby" },
];

function MultiSelectWithSelect() {
  const [selected, setSelected] = useState([]);

  const handleChange = (e) => {
    const selectedId = Number(e.target.value);
    if (!selectedId) return;

    const option = options.find((opt) => opt.id === selectedId);
    if (option && !selected.find((item) => item.id === selectedId)) {
      setSelected((prev) => [...prev, option]);
    }

    e.target.value = "";
  };

  const removeTag = (id) => {
    setSelected((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div style={{ padding: "40px", maxWidth: "400px", margin: "0 auto" }}>
      <h2>Multi Select Dropdown</h2>

      <select
        onChange={handleChange}
        defaultValue=""
        style={{
          width: "100%",
          padding: "10px",
          fontSize: "16px",
          borderRadius: "4px",
          border: "1px solid #ccc",
        }}
      >
        <option value="" disabled>
          Select options...
        </option>
        {options.map((option) => (
          <option
            key={option.id}
            value={option.id}
            disabled={selected.some((s) => s.id === option.id)}
          >
            {option.label}
          </option>
        ))}
      </select>

      {/* Selected tags */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "8px",
          marginTop: "12px",
        }}
      >
        {selected.map((item) => (
          <span
            key={item.id}
            style={{
              background: "#e0e7ff",
              borderRadius: "4px",
              padding: "4px 10px",
              fontSize: "14px",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            {item.label}
            <button
              onClick={() => removeTag(item.id)}
              style={{
                border: "none",
                background: "transparent",
                cursor: "pointer",
                fontWeight: "bold",
                fontSize: "14px",
                lineHeight: 1,
              }}
            >
              ×
            </button>
          </span>
        ))}
      </div>
    </div>
  );
}

export default MultiSelectWithSelect;
