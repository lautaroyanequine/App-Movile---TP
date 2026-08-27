/**
 * LoginForm.tsx
 * ─────────────────────────────────────────────────────────────
 * QUÉ VA ACÁ:
 * - El formulario visual de login (inputs de usuario/contraseña, botón submit).
 * - Usa el hook useLoginMutation de ../api/useLoginMutation.ts para ejecutar el login.
 * - Usa componentes puros de shared/ui (Input, Button) — NUNCA estilos hardcodeados
 *   que dupliquen el design system.
 * - Maneja el estado local del form (react-hook-form recomendado dado que es .NET +
 *   validaciones probablemente parecidas a las del backend).
 *
 * QUÉ NO VA ACÁ:
 * - La llamada HTTP directa (eso vive en api/).
 * - Lógica de qué pasa después del login exitoso más allá de redirigir
 *   (delegar a useAuth si la lógica crece).
 *
 * SE IMPORTA EN:
 * - features/auth/index.ts (para exponerlo como LoginPage o dentro de una página)
 * - app/router.tsx (indirectamente, vía el index.ts de la feature)
 */

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLoginMutation } from "../api/useLoginMutation";
import { Button } from "@/shared/ui/Button";
import { Input } from "@/shared/ui/Input";

export function LoginForm() {
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const loginMutation = useLoginMutation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginMutation.mutate(
      { usuario, password },
      { onSuccess: () => navigate("/dashboard") }
    );
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input
        label="Usuario"
        value={usuario}
        onChange={(e) => setUsuario(e.target.value)}
      />
      <Input
        label="Contraseña"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <Button type="submit" loading={loginMutation.isPending}>
        Ingresar
      </Button>
      {loginMutation.isError && (
        <p className="text-red-500 text-sm">Usuario o contraseña incorrectos.</p>
      )}
    </form>
  );
}
