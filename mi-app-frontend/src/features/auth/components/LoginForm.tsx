// OJO: la arquitectura original usa .tsx (React). Vos elegiste TS puro + HTML/CSS,
// así que este archivo debería ser en la práctica un módulo TS que:
//  - Crea el formulario de login manipulando el DOM (o usando <template> de HTML).
//  - Llama a api/useLoginMutation.ts al enviar el form.
//  - Muestra errores de validación básicos.
// Si mantenés .tsx tendrías que sumar React; si es TS puro, renombralo a LoginForm.ts.

export function renderLoginForm(container: HTMLElement): void {
  // TODO: construir el <form> (o clonar un <template>) y bindear el submit
}
