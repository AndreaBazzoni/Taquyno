import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import NoteCard from "./components/NoteCard";
import NoteForm from "./components/NoteForm";
import {
  STORAGE_KEY,
  exportNotes,
  loadNotes,
  loadTheme,
  parseNotes,
  saveNotes,
  saveTheme,
  type Theme,
} from "./storage";
import type { Note, NoteDraft } from "./types";
import { notificationsSupported, useReminders } from "./useReminders";

type View = "notes" | "reminders" | "archive";

interface Toast {
  id: string;
  text: string;
}

export default function App() {
  const [notes, setNotes] = useState<Note[]>(loadNotes);
  const [view, setView] = useState<View>("notes");
  const [query, setQuery] = useState("");
  const [composing, setComposing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [theme, setTheme] = useState<Theme>(loadTheme);
  const [permission, setPermission] = useState<NotificationPermission | null>(
    notificationsSupported() ? Notification.permission : null,
  );
  const fileRef = useRef<HTMLInputElement>(null);

  // Salvataggio automatico
  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  // Sincronizzazione tra schede aperte
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) setNotes(loadNotes());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  // Tema
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    saveTheme(theme);
  }, [theme]);

  const pushToast = useCallback((text: string) => {
    const id = crypto.randomUUID();
    setToasts((t) => [...t, { id, text }]);
    window.setTimeout(
      () => setToasts((t) => t.filter((x) => x.id !== id)),
      8000,
    );
  }, []);

  // Promemoria scaduti: avviso interno + marca come notificati
  const onDue = useCallback(
    (due: Note[]) => {
      const ids = new Set(due.map((n) => n.id));
      setNotes((all) =>
        all.map((n) => (ids.has(n.id) ? { ...n, notified: true } : n)),
      );
      for (const n of due) pushToast(`🔔 ${n.title || n.content.slice(0, 60)}`);
    },
    [pushToast],
  );
  useReminders(notes, onDue);

  const updateNote = (id: string, patch: Partial<Note>) =>
    setNotes((all) =>
      all.map((n) =>
        n.id === id ? { ...n, ...patch, updatedAt: Date.now() } : n,
      ),
    );

  const addNote = (draft: NoteDraft) => {
    if (!draft.title && !draft.content) return;
    const now = Date.now();
    setNotes((all) => [
      {
        id: crypto.randomUUID(),
        ...draft,
        pinned: false,
        archived: false,
        notified: false,
        createdAt: now,
        updatedAt: now,
      },
      ...all,
    ]);
  };

  const saveEdit = (note: Note, draft: NoteDraft) => {
    updateNote(note.id, {
      ...draft,
      // Se cambia il promemoria, deve poter scattare di nuovo
      notified:
        draft.reminderAt === note.reminderAt ? note.notified : false,
    });
    setEditingId(null);
  };

  const deleteNote = (id: string) => {
    if (!window.confirm("Eliminare definitivamente questa nota?")) return;
    setNotes((all) => all.filter((n) => n.id !== id));
    setEditingId(null);
  };

  const requestPermission = async () => {
    if (!notificationsSupported()) return;
    setPermission(await Notification.requestPermission());
  };

  const onImport = async (file: File) => {
    try {
      const imported = parseNotes(await file.text());
      setNotes((all) => {
        const known = new Set(all.map((n) => n.id));
        return [...imported.filter((n) => !known.has(n.id)), ...all];
      });
      pushToast(`Importate ${imported.length} note`);
    } catch {
      pushToast("File non valido: impossibile importare");
    }
  };

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return notes
      .filter((n) => {
        if (view === "archive") return n.archived;
        if (n.archived) return false;
        if (view === "reminders") return n.reminderAt !== null;
        return true;
      })
      .filter(
        (n) =>
          !q ||
          n.title.toLowerCase().includes(q) ||
          n.content.toLowerCase().includes(q),
      )
      .sort((a, b) => {
        if (view === "reminders")
          return (a.reminderAt ?? 0) - (b.reminderAt ?? 0);
        if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
        return b.updatedAt - a.updatedAt;
      });
  }, [notes, view, query]);

  const pinned = view === "notes" ? visible.filter((n) => n.pinned) : [];
  const others = view === "notes" ? visible.filter((n) => !n.pinned) : visible;
  const editing = notes.find((n) => n.id === editingId) ?? null;

  const renderCard = (n: Note) => (
    <NoteCard
      key={n.id}
      note={n}
      onOpen={() => setEditingId(n.id)}
      onTogglePin={() => updateNote(n.id, { pinned: !n.pinned })}
      onToggleArchive={() => updateNote(n.id, { archived: !n.archived })}
      onDelete={() => deleteNote(n.id)}
    />
  );

  const emptyText =
    query.trim() !== ""
      ? "Nessuna nota corrisponde alla ricerca."
      : view === "archive"
        ? "L'archivio è vuoto."
        : view === "reminders"
          ? "Nessun promemoria impostato."
          : "Le note che crei appariranno qui.";

  return (
    <div className="app">
      <header className="topbar">
        <div className="topbar-main">
        <h1 className="logo">
          <span aria-hidden="true">📒</span> Taquyno
        </h1>
        <div className="topbar-actions">
          {permission === "default" && (
            <button className="btn" onClick={requestPermission}>
              Attiva notifiche
            </button>
          )}
          {permission === "denied" && (
            <span className="hint" title="Riattivale dalle impostazioni del sito nel browser">
              Notifiche bloccate
            </span>
          )}
          <button
            className="icon-btn"
            onClick={() => exportNotes(notes)}
            title="Esporta backup (JSON)"
            aria-label="Esporta backup"
          >
            <span aria-hidden="true">⬇️</span>
            <span className="btn-label">Esporta</span>
          </button>
          <button
            className="icon-btn"
            onClick={() => fileRef.current?.click()}
            title="Importa backup (JSON)"
            aria-label="Importa backup"
          >
            <span aria-hidden="true">⬆️</span>
            <span className="btn-label">Importa</span>
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void onImport(f);
              e.target.value = "";
            }}
          />
          <button
            className="icon-btn"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            title="Cambia tema"
            aria-label="Cambia tema"
          >
            <span aria-hidden="true">{theme === "dark" ? "☀️" : "🌙"}</span>
            <span className="btn-label">Tema</span>
          </button>
        </div>
        </div>
      </header>

      <nav className="tabs" aria-label="Sezioni">
        {(
          [
            ["notes", "Note"],
            ["reminders", "Promemoria"],
            ["archive", "Archivio"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            className={`tab ${view === key ? "active" : ""}`}
            aria-current={view === key ? "page" : undefined}
            onClick={() => setView(key)}
          >
            {label}
          </button>
        ))}
      </nav>

      <main>
        <div
          className={`note-bar ${composing && view !== "archive" ? "composing" : ""} ${view === "archive" ? "search-only" : ""}`}
        >
        {view !== "archive" && (
          <section className="composer" aria-label="Nuova nota">
            {composing ? (
              <NoteForm
                autoFocus
                submitLabel="Aggiungi"
                onSubmit={(d) => {
                  addNote(d);
                  setComposing(false);
                }}
                onCancel={() => setComposing(false)}
              />
            ) : (
              <button
                className="composer-collapsed"
                onClick={() => setComposing(true)}
              >
                Scrivi una nota…
              </button>
            )}
          </section>
        )}
        <input
          type="search"
          className="search"
          placeholder="🔍 Cerca nelle note"
          aria-label="Cerca nelle note"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        </div>

        {visible.length === 0 && <p className="empty">{emptyText}</p>}

        {pinned.length > 0 && (
          <>
            <h2 className="section-label">Fissate</h2>
            <div className="grid">{pinned.map(renderCard)}</div>
            {others.length > 0 && <h2 className="section-label">Altre</h2>}
          </>
        )}
        {others.length > 0 && <div className="grid">{others.map(renderCard)}</div>}
      </main>

      {editing && (
        <div
          className="modal-backdrop"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setEditingId(null);
          }}
        >
          <div className="modal" role="dialog" aria-modal="true" aria-label="Modifica nota">
            <NoteForm
              autoFocus
              initial={editing}
              submitLabel="Salva"
              onSubmit={(d) => saveEdit(editing, d)}
              onCancel={() => setEditingId(null)}
              onDelete={() => deleteNote(editing.id)}
            />
          </div>
        </div>
      )}

      <div className="toasts" role="status" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className="toast">
            <span>{t.text}</span>
            <button
              className="icon-btn"
              aria-label="Chiudi avviso"
              onClick={() => setToasts((all) => all.filter((x) => x.id !== t.id))}
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
