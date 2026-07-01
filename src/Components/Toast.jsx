import React from "react";

const styles = `
@keyframes slideIn {
  from { transform: translateX(110%); opacity: 0; }
  to   { transform: translateX(0);    opacity: 1; }
}
@keyframes slideOut {
  from { transform: translateX(0);    opacity: 1; }
  to   { transform: translateX(110%); opacity: 0; }
}
.toast {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px;
  border-radius: 5px;
  margin: 10px 0;
  animation: slideIn 0.3s ease forwards;
}
.toast.closing {
  animation: slideOut 0.3s ease forwards;
}
.toast.success {
  background-color: #d4edda;
  color: #155724;
}
.toast.error {
  background-color: #f8d7da;
  color: #721c24;
}
.toast.warning {
  background-color: #fff3cd;
  color: #856404;
}
`;

const ToastComponent = ({ message, type, onClose, position }) => {
  const [closing, setClosing] = React.useState(false);

  const handleClose = () => {
    setClosing(true);
    setTimeout(onClose, 300);
  };

  React.useEffect(() => {
    const timer = setTimeout(handleClose, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`toast ${type}${closing ? " closing" : ""}`}
      style={{ width: "300px", position: "fixed", ...position }}
    >
      <span>{message}</span>
      <button onClick={handleClose}>Close</button>
    </div>
  );
};

const BUTTONS = [
  {
    label: "Top Left",
    type: "success",
    position: { top: "20px", left: "20px" },
  },
  {
    label: "Top Center",
    type: "warning",
    position: { top: "20px", left: "50%", transform: "translateX(-50%)" },
  },
  {
    label: "Top Right",
    type: "error",
    position: { top: "20px", right: "20px" },
  },
  {
    label: "Bottom Left",
    type: "error",
    position: { bottom: "20px", left: "20px" },
  },
  {
    label: "Bottom Center",
    type: "success",
    position: { bottom: "20px", left: "50%", transform: "translateX(-50%)" },
  },
  {
    label: "Bottom Right",
    type: "warning",
    position: { bottom: "20px", right: "20px" },
  },
];

const Toast = () => {
  const [toasts, setToasts] = React.useState([]);

  React.useEffect(() => {
    const styleTag = document.createElement("style");
    styleTag.innerHTML = styles;
    document.head.appendChild(styleTag);
    return () => document.head.removeChild(styleTag);
  }, []);

  const handleClick = (label, type, position) => {
    const id = Date.now();
    setToasts((prev) => [
      ...prev,
      { id, message: `${label} toast!`, type, position },
    ]);
  };

  const handleClose = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div>
      {toasts.map((t) => (
        <ToastComponent
          key={t.id}
          message={t.message}
          type={t.type}
          onClose={() => handleClose(t.id)}
          position={t.position}
        />
      ))}

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "8px",
          padding: "10px",
        }}
      >
        {BUTTONS.map((btn) => (
          <button
            key={btn.label}
            onClick={() => handleClick(btn.label, btn.type, btn.position)}
          >
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Toast;
