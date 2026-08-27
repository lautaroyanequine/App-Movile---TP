// Componente de diseño puro: input reutilizable con estilos consistentes.
// Igual que Button/Modal: cero lógica de negocio, cero imports de features.

export interface InputOptions {
  type?: string;
  placeholder?: string;
  name: string;
}

export function createInput(options: InputOptions): HTMLInputElement {
  const input = document.createElement("input");
  input.type = options.type ?? "text";
  input.placeholder = options.placeholder ?? "";
  input.name = options.name;
  input.className = "input";
  return input;
}
