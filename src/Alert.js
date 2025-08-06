import { useState } from "react";

export function Alert({
  type = "information",
  heading,
  children,
  closable,
  onClose,
}) {
  const [visible, setVisible] = useState(true);
  if (onClose) {
    onClose();
  }
  if (!visible) {
    return null;
  }
  function handleCloseClick() {
    setVisible(false);
  }
  return (
    <div>
      <div>
        <span
          role="img"
          aria-label={type === "warning" ? "Ostrzeżenie" : "Informacja"}
        >
          {type === "warning" ? "W" : "I"}
        </span>
        <span>{heading}</span>
      </div>
      {closable && (
        <button aria-label="Colse" onClick={handleCloseClick}>
          <span role="img" aria-label="Close">
            X
          </span>
        </button>
      )}
      <div>{children}</div>
    </div>
  );
}
