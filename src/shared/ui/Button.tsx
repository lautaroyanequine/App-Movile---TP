// Componente de diseño puro, SIN lógica de negocio ni conocimiento de ninguna feature.
// En TS puro + HTML/CSS: una función que crea/devuelve un <button> con estilos de global.css o Button.css.
// Renombrar a .ts si no usás JSX/React.

export interface ButtonOptions {
  label: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "danger";
}

export function createButton(options: ButtonOptions): HTMLButtonElement {
  const btn = document.createElement("button");
  btn.textContent = options.label;
  btn.className = `btn btn--${options.variant ?? "primary"}`;
  if (options.onClick) btn.addEventListener("click", options.onClick);
  return btn;
}
