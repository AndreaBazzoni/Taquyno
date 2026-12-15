import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { fromLocalInput, toLocalInput } from "../dates";
import { COLOR_LABELS, NOTE_COLORS, type NoteDraft } from "../types";
import { notificationsSupported } from "../useReminders";

interface Props {
  initial?: NoteDraft;
  autoFocus?: boolean;
  submitLabel: string;
  onSubmit: (draft: NoteDraft) => void;
  onCancel: () => void;
  onDelete?: () => void;
}

const EMPTY: NoteDraft = {
  title: "",
  content: "",
  color: "default",
  reminderAt: null,
};

export default function NoteForm({
  initial = EMPTY,
  autoFocus,
  submitLabel,
  onSubmit,
  onCancel,
  onDelete,
}: Props) {
  const [title, setTitle] = useState(initial.title);
  const [content, setContent] = useState(initial.content);
  const [color, setColor] = useState(initial.color);
  const [reminder, setReminder] = useState(toLocalInput(initial.reminderAt));
  const textRef = useRef<HTMLTextAreaElement>(null);

  // Adatta l'altezza della textarea al contenuto
  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 360)}px`;
  }, [content]);

  useEffect(() => {
    if (autoFocus) textRef.current?.focus();
  }, [autoFocus]);

  const submit = () => {
    onSubmit({
      title: title.trim(),
      content: content.trim(),
      color,
      reminderAt: fromLocalInput(reminder),
    });
  };

  const onReminderChange = (value: string) => {
    setReminder(value);
    // Il permesso va chiesto in risposta a un'azione dell'utente
    if (
      value &&
      notificationsSupported() &&
      Notification.permission === "default"
    ) {
      void Notification.requestPermission();
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLFormElement>) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      submit();
    } else if (e.key === "Escape") {
      e.preventDefault();
      onCancel();
    }
  };

  return (
    <form
      className="note-form"
      data-color={color}
      onKeyDown={onKeyDown}
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      <input
        className="form-title"
        placeholder="Titolo"
        aria-label="Titolo"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        ref={textRef}
        className="form-content"
        placeholder="Scrivi una nota…"
        aria-label="Testo della nota"
        rows={3}
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <div className="form-options">
        <div className="palette" role="radiogroup" aria-label="Colore">
          {NOTE_COLORS.map((c) => (
            <button
              key={c}
              type="button"
              role="radio"
              aria-checked={color === c}
              aria-label={COLOR_LABELS[c]}
              title={COLOR_LABELS[c]}
              className={`swatch ${color === c ? "selected" : ""}`}
              data-color={c}
              onClick={() => setColor(c)}
            />
          ))}
        </div>

        <label className="reminder-field">
          <span>🔔 Promemoria</span>
          <input
            type="datetime-local"
            value={reminder}
            onChange={(e) => onReminderChange(e.target.value)}
          />
          {reminder && (
            <button
              type="button"
              className="link-btn"
              onClick={() => setReminder("")}
            >
              Rimuovi
            </button>
          )}
        </label>
      </div>

      <div className="form-actions">
        {onDelete && (
          <button
            type="button"
            className="btn danger"
            onClick={onDelete}
          >
            Elimina
          </button>
        )}
        <span className="spacer" />
        <button type="button" className="btn" onClick={onCancel}>
          Annulla
        </button>
        <button type="submit" className="btn primary">
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
