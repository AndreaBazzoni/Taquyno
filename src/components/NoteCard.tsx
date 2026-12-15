import { formatReminder } from "../dates";
import type { Note } from "../types";

interface Props {
  note: Note;
  onOpen: () => void;
  onTogglePin: () => void;
  onToggleArchive: () => void;
  onDelete: () => void;
}

export default function NoteCard({
  note,
  onOpen,
  onTogglePin,
  onToggleArchive,
  onDelete,
}: Props) {
  const overdue =
    note.reminderAt !== null && note.reminderAt <= Date.now() && note.notified;

  return (
    <article className="card" data-color={note.color}>
      <button
        type="button"
        className="card-body"
        onClick={onOpen}
        aria-label={`Apri nota ${note.title || "senza titolo"}`}
      >
        {note.title && <h3>{note.title}</h3>}
        {note.content && <p>{note.content}</p>}
        {note.reminderAt !== null && (
          <span className={`chip ${overdue ? "chip-done" : ""}`}>
            🔔 {formatReminder(note.reminderAt)}
          </span>
        )}
      </button>

      <div className="card-actions">
        <button
          type="button"
          className="icon-btn"
          onClick={onTogglePin}
          aria-pressed={note.pinned}
          title={note.pinned ? "Rimuovi dai fissati" : "Fissa in alto"}
          aria-label={note.pinned ? "Rimuovi dai fissati" : "Fissa in alto"}
        >
          {note.pinned ? "📌" : "📍"}
        </button>
        <button
          type="button"
          className="icon-btn"
          onClick={onToggleArchive}
          title={note.archived ? "Ripristina" : "Archivia"}
          aria-label={note.archived ? "Ripristina" : "Archivia"}
        >
          {note.archived ? "📤" : "🗄️"}
        </button>
        <button
          type="button"
          className="icon-btn"
          onClick={onDelete}
          title="Elimina"
          aria-label="Elimina"
        >
          🗑️
        </button>
      </div>
    </article>
  );
}
