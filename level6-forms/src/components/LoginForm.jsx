import { useState } from "react";
import { loginRequest } from "../api/authApi";
import { loginDto } from "../dto/loginDto";
import { validateLogin } from "../validators/loginValidator";

export default function LoginForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    const form = e.currentTarget; // ← CLAVE

    setLoading(true);
    setError(null);
    setSuccess(false);

    const formValues = Object.fromEntries(new FormData(form));

    const validationError = validateLogin(formValues);
    if (validationError) {
      setError(validationError);
      setLoading(false);
      return;
    }

    const dto = loginDto(formValues);

    try {
      await loginRequest(dto);
      setSuccess(true);
      form.reset(); // ← ahora SI es seguro
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>

      <input name="email" type="email" placeholder="Email" required />

      <input
        name="password"
        type="password"
        placeholder="Contraseña"
        required
        minLength={6}
      />

      <button disabled={loading}>{loading ? "Enviando..." : "Ingresar"}</button>

      {/* Errores backend / validación */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Feedback optimista */}
      {success && <p style={{ color: "green" }}>Login exitoso</p>}
    </form>
  );
}
