import { NOTE_COLORS, type Note, type NoteColor } from "./types";

export const STORAGE_KEY = "taquyno.notes.v1";
const THEME_KEY = "taquyno.theme";

/** Valida un valore sconosciuto e lo trasforma in una Note, oppure null. */
function parseNote(raw: unknown): Note | null {
  if (typeof raw !== "object" || raw === null) return null;
  const r = raw as Record<string, unknown>;
  if (typeof r.id !== "string" || r.id === "") return null;

  const now = Date.now();
  const color = NOTE_COLORS.includes(r.color as NoteColor)
    ? (r.color as NoteColor)
    : "default";

  return {
    id: r.id,
    title: typeof r.title === "string" ? r.title : "",
    content: typeof r.content === "string" ? r.content : "",
    color,
    pinned: r.pinned === true,
    archived: r.archived === true,
    reminderAt: typeof r.reminderAt === "number" ? r.reminderAt : null,
    notified: r.notified === true,
    createdAt: typeof r.createdAt === "number" ? r.createdAt : now,
    updatedAt: typeof r.updatedAt === "number" ? r.updatedAt : now,
  };
}

export function parseNotes(json: string): Note[] {
  const data: unknown = JSON.parse(json);
  if (!Array.isArray(data)) throw new Error("Formato non valido");
  return data.map(parseNote).filter((n): n is Note => n !== null);
}

export function loadNotes(): Note[] {
  try {
    const json = localStorage.getItem(STORAGE_KEY);
    return json ? parseNotes(json) : [];
  } catch {
    return [];
  }
}

export function saveNotes(notes: Note[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch (err) {
    console.error("Impossibile salvare le note", err);
  }
}

export type Theme = "light" | "dark";

export function loadTheme(): Theme {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function saveTheme(theme: Theme): void {
  localStorage.setItem(THEME_KEY, theme);
}

/** Scarica le note come file JSON (backup). */
export function exportNotes(notes: Note[]): void {
  const blob = new Blob([JSON.stringify(notes, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `taquyno-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}
