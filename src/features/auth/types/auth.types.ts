// Tipos exclusivos de la feature auth.
// Definí acá la forma de la data que devuelve la API externa de autenticación.

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface Session {
  token: string;
  userId: string;
  // TODO: completar con los campos reales que devuelva tu API externa
}
