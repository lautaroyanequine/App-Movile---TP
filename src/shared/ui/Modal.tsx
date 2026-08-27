/**
 * Modal.tsx
 * ─────────────────────────────────────────────────────────────
 * QUÉ VA ACÁ:
 * - Componente puro de modal/dialog reusable (overlay + contenedor + close button).
 * - Recibe `isOpen`, `onClose`, y `children` — el CONTENIDO del modal lo define
 *   quien lo usa (ej: features/billing podría meter acá la confirmación de cierre
 *   de turno).
 *
 * NO IMPORTAR NADA DE features/** ACÁ.
 *
 * SE IMPORTA EN:
 * - Cualquier feature que necesite confirmar una acción o mostrar un formulario
 *   flotante (ej: confirmar cierre de turno, editar un producto, etc.)
 */

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
};

export function Modal({ isOpen, onClose, children }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg p-6 min-w-[320px]"
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}
