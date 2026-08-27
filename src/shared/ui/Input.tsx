/**
 * Input.tsx
 * ─────────────────────────────────────────────────────────────
 * QUÉ VA ACÁ:
 * - Igual que Button.tsx: componente puro de design system.
 * - Acepta label, error (string) para mostrar validaciones, y el resto de
 *   props nativas de <input>.
 *
 * NO IMPORTAR NADA DE features/** ACÁ.
 *
 * SE IMPORTA EN:
 * - features/auth/components/LoginForm.tsx y cualquier otro form de la app.
 */

import { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
};

export function Input({ label, error, className = "", id, ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      <input
        id={id}
        className={`rounded-md border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
          error ? "border-red-500" : "border-gray-300"
        } ${className}`}
        {...props}
      />
      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  );
}
