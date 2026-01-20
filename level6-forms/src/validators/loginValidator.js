export function validateLogin(values) {
  if (!values.email.includes("@")) {
    return "Email inválido";
  }

  if (values.password.length < 6) {
    return "La contraseña debe tener al menos 6 caracteres";
  }

  return null;
}
