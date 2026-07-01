import { useState, useRef, useEffect } from "react";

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

function MultiSelectDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState([]);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleOption = (option) => {
    setSelected((prev) =>
      prev.find((item) => item.id === option.id)
        ? prev.filter((item) => item.id !== option.id)
        : [...prev, option],
    );
  };

  const removeTag = (id) => {
    setSelected((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div style={{ padding: "40px", maxWidth: "400px", margin: "0 auto" }}>
      <h2>Multi Select Dropdown</h2>
      <div ref={dropdownRef} style={{ position: "relative" }}>
        {/* Selected tags & trigger */}
        <div
          onClick={() => setIsOpen((prev) => !prev)}
          style={{
            border: "1px solid #ccc",
            borderRadius: "4px",
            padding: "8px",
            minHeight: "40px",
            display: "flex",
            flexWrap: "wrap",
            gap: "4px",
            cursor: "pointer",
            background: "#fff",
          }}
        >
          {selected.length === 0 && (
            <span style={{ color: "#999" }}>Select options...</span>
          )}
          {selected.map((item) => (
            <span
              key={item.id}
              style={{
                background: "#e0e7ff",
                borderRadius: "4px",
                padding: "2px 8px",
                fontSize: "14px",
                display: "flex",
                alignItems: "center",
                gap: "4px",
              }}
            >
              {item.label}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removeTag(item.id);
                }}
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

        {/* Dropdown list */}
        {isOpen && (
          <ul
            style={{
              position: "absolute",
              top: "100%",
              left: 0,
              right: 0,
              border: "1px solid #ccc",
              borderRadius: "4px",
              marginTop: "4px",
              padding: 0,
              listStyle: "none",
              maxHeight: "200px",
              overflowY: "auto",
              background: "#fff",
              zIndex: 10,
              boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
            }}
          >
            {options.map((option) => {
              const isSelected = selected.some((s) => s.id === option.id);
              return (
                <li
                  key={option.id}
                  onClick={() => toggleOption(option)}
                  style={{
                    padding: "8px 12px",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    background: isSelected ? "#f0f4ff" : "#fff",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={isSelected}
                    readOnly
                    style={{ pointerEvents: "none" }}
                  />
                  {option.label}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}

export default MultiSelectDropdown;
