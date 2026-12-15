export const NOTE_COLORS = [
  "default",
  "yellow",
  "green",
  "blue",
  "pink",
  "purple",
  "orange",
] as const;

export type NoteColor = (typeof NOTE_COLORS)[number];

export const COLOR_LABELS: Record<NoteColor, string> = {
  default: "Nessun colore",
  yellow: "Giallo",
  green: "Verde",
  blue: "Blu",
  pink: "Rosa",
  purple: "Viola",
  orange: "Arancione",
};

export interface Note {
  id: string;
  title: string;
  content: string;
  color: NoteColor;
  pinned: boolean;
  archived: boolean;
  /** Timestamp (ms) del promemoria, oppure null */
  reminderAt: number | null;
  /** true se la notifica per questo promemoria è già stata mostrata */
  notified: boolean;
  createdAt: number;
  updatedAt: number;
}

/** Dati modificabili dall'utente nel form */
export interface NoteDraft {
  title: string;
  content: string;
  color: NoteColor;
  reminderAt: number | null;
}
