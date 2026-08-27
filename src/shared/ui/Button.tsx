/**
 * Button.tsx
 * ─────────────────────────────────────────────────────────────
 * QUÉ VA ACÁ:
 * - Componentes PUROS de design system: sin conocimiento de negocio, sin
 *   fetching, sin importar nada de features/**.
 * - Reciben props genéricas (variant, size, loading, disabled, children)
 *   y se estilizan con Tailwind usando clases utilitarias o cva/clsx.
 * - Este archivo NUNCA debe importar nada de "@/features/*".
 *
 * REGLA CLAVE DE shared/ui:
 * - Si un componente necesita saber algo de negocio (ej: "el usuario tiene
 *   permiso X"), NO VA ACÁ. Va en la feature correspondiente, que puede
 *   COMPONER este Button pero no al revés.
 *
 * SE IMPORTA EN:
 * - Cualquier componente de cualquier feature (features/auth/components/LoginForm.tsx,
 *   features/billing/components/CierreTurnoResumen.tsx, etc.)
 */

import { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "danger";
  loading?: boolean;
};

export function Button({
  variant = "primary",
  loading,
  disabled,
  children,
  className = "",
  ...props
}: ButtonProps) {
  const base = "rounded-md px-4 py-2 font-medium transition disabled:opacity-50";
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "bg-gray-200 text-gray-900 hover:bg-gray-300",
    danger: "bg-red-600 text-white hover:bg-red-700",
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? "Cargando..." : children}
    </button>
  );
}
