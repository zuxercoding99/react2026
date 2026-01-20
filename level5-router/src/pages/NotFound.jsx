import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div>
      <h2>404 - Página no encontrada</h2>
      <p>La página que buscas no existe.</p>
      <Link to="/">Volver al Home</Link>
    </div>
  );
}
