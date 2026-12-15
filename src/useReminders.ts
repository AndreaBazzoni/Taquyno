import { useEffect, useRef } from "react";
import type { Note } from "./types";

const CHECK_INTERVAL_MS = 10_000;

export function notificationsSupported(): boolean {
  return typeof Notification !== "undefined";
}

/**
 * Controlla periodicamente i promemoria scaduti e non ancora notificati.
 * Funziona solo finché la pagina è aperta (anche in background).
 * `onDue` riceve le note scadute: l'app mostra un avviso interno e
 * segna la nota come notificata. La notifica di sistema è mostrata
 * solo se l'utente ha concesso il permesso.
 */
export function useReminders(notes: Note[], onDue: (due: Note[]) => void) {
  const notesRef = useRef(notes);
  const onDueRef = useRef(onDue);
  notesRef.current = notes;
  onDueRef.current = onDue;

  useEffect(() => {
    const check = () => {
      const now = Date.now();
      const due = notesRef.current.filter(
        (n) =>
          n.reminderAt !== null &&
          n.reminderAt <= now &&
          !n.notified &&
          !n.archived,
      );
      if (due.length === 0) return;

      if (notificationsSupported() && Notification.permission === "granted") {
        for (const n of due) {
          try {
            const notif = new Notification(n.title || "Promemoria", {
              body: n.content.slice(0, 140),
              tag: n.id,
            });
            notif.onclick = () => {
              window.focus();
              notif.close();
            };
          } catch {
            // Alcuni browser (es. mobile) non permettono il costruttore: ignoro.
          }
        }
      }
      onDueRef.current(due);
    };

    check();
    const id = window.setInterval(check, CHECK_INTERVAL_MS);
    document.addEventListener("visibilitychange", check);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", check);
    };
  }, []);
}
