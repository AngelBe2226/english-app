import { useEffect, useRef, useState } from "react";
import { useProgress } from "../progress";
import { evaluate } from "../achievements";

// Vigila el progreso y, cuando se desbloquea un logro nuevo, muestra un aviso
// breve. Los ya vistos se recuerdan por dispositivo; la primera vez se marcan
// como vistos todos los conseguidos, sin avisar (no hay «lluvia» de avisos).
const SEEN_KEY = "ach:seen";

export default function AchievementToast({ onOpen }) {
  const { progress, loaded } = useProgress();
  const [toast, setToast] = useState(null);
  const timer = useRef(null);

  useEffect(() => {
    if (!loaded) return;
    const earned = evaluate(progress).filter((a) => a.earned);
    let seen;
    try {
      seen = JSON.parse(localStorage.getItem(SEEN_KEY));
    } catch {
      seen = null;
    }
    if (!Array.isArray(seen)) {
      localStorage.setItem(SEEN_KEY, JSON.stringify(earned.map((a) => a.id)));
      return;
    }
    if (!earned.length) return;
    const fresh = earned.filter((a) => !seen.includes(a.id));
    if (!fresh.length) return;
    localStorage.setItem(SEEN_KEY, JSON.stringify([...seen, ...fresh.map((a) => a.id)]));
    setToast(fresh[fresh.length - 1]);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 5000);
  }, [progress, loaded]);

  useEffect(() => () => clearTimeout(timer.current), []);

  if (!toast) return null;
  return (
    <button
      className="ach-toast"
      role="status"
      onClick={() => {
        setToast(null);
        onOpen?.();
      }}
    >
      <span className="ach-toast-icon" aria-hidden="true">
        {toast.icon}
      </span>
      <span className="ach-toast-text">
        <span className="ach-toast-kicker">Sello conseguido</span>
        <b>{toast.label}</b>
        <span>{toast.desc}</span>
      </span>
    </button>
  );
}
