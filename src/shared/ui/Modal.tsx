// Componente de diseño puro: modal genérico reutilizable por cualquier feature.
// No debe importar nada de features/*. Solo maneja abrir/cerrar/mostrar contenido.

export function createModal(contentEl: HTMLElement): { open: () => void; close: () => void } {
  const overlay = document.createElement("div");
  overlay.className = "modal-overlay";
  overlay.appendChild(contentEl);

  return {
    open: () => document.body.appendChild(overlay),
    close: () => overlay.remove(),
  };
}
