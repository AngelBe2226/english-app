import { Component } from "react";

// Estados de carga y error con cariño: en vez de un "Cargando…" seco, un
// esqueleto que insinúa la estructura (más cómodo, menos espera percibida); y
// un estado de error amable con reintento. Sin dependencias.

export function LoadingSkeleton() {
  return (
    <div className="skeleton" aria-busy="true" aria-label="Cargando contenido">
      <div className="sk sk-kicker" />
      <div className="sk sk-title" />
      <div className="sk sk-line" style={{ width: "92%" }} />
      <div className="sk sk-line" style={{ width: "84%" }} />
      <div className="sk sk-line" style={{ width: "60%" }} />
      <div className="sk sk-card" />
      <div className="sk sk-card" />
    </div>
  );
}

export function ErrorState({ blockId, onRetry }) {
  return (
    <div className="state-empty">
      <h3>No se pudo cargar el bloque {blockId}</h3>
      <p>Puede ser un problema de conexión. Inténtalo de nuevo.</p>
      {onRetry && (
        <button className="srs-show" onClick={onRetry}>
          Reintentar
        </button>
      )}
    </div>
  );
}

// Barrera de errores: si una pantalla falla al pintarse (o no se pudo
// descargar su código, p. ej. sin conexión), se muestra esto en lugar de dejar
// toda la app en blanco. Se reinicia al cambiar de pantalla (key en App).

// Para piezas accesorias (aviso de logros…): si fallan, no se muestran y la
// app sigue funcionando.
export class QuietBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export class ViewBoundary extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    const chunk = /dynamically imported module|Failed to fetch|Importing a module script failed/i.test(String(error?.message));
    return (
      <div className="state-empty" role="alert">
        <h3>{chunk ? "No se pudo descargar esta pantalla" : "Algo falló al mostrar esta pantalla"}</h3>
        <p>
          {chunk
            ? "Parece un problema de conexión. Tu progreso está a salvo."
            : "Tu progreso está a salvo. Prueba a recargar; si se repite, vuelve al inicio."}
        </p>
        <div className="state-actions">
          <button className="srs-show" onClick={() => window.location.reload()}>
            Recargar
          </button>
          {this.props.onHome && (
            <button className="ghost-btn" onClick={() => { this.setState({ error: null }); this.props.onHome(); }}>
              Ir al inicio
            </button>
          )}
        </div>
      </div>
    );
  }
}
