// Iconos de trazo de la app (24×24, currentColor). Usarlos en controles y
// contadores en lugar de emojis: se ven igual en todos los sistemas, heredan
// el color del texto y respetan el modo oscuro.
// Para añadir uno: una entrada más en PATHS (trazos de 1.8 px, sin relleno).
const PATHS = {
  flame: "M12 3c.5 3-2 4.5-2 7a2 2 0 0 0 4 0c0-1 0-1.6-.4-2.4C16 9 18 11.6 18 14.5A6 6 0 0 1 6 14.5C6 10 10.5 8 12 3z",
  book: "M4 5.5A1.5 1.5 0 0 1 5.5 4H11v15H5.5A1.5 1.5 0 0 0 4 20.5zM20 5.5A1.5 1.5 0 0 0 18.5 4H13v15h5.5a1.5 1.5 0 0 1 1.5 1.5z",
  target: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zM12 12h.01",
  check: "M5 12.5l4.5 4.5L19 7.5",
  cross: "M6 6l12 12M18 6L6 18",
};

export default function Icon({ name, size = 16, className = "", title }) {
  return (
    <svg
      className={"icon " + className}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden={title ? undefined : "true"}
      role={title ? "img" : undefined}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {title && <title>{title}</title>}
      <path d={PATHS[name]} />
    </svg>
  );
}
