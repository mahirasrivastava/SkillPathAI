const STORAGE_KEY = "skillpath_notes";

function currentUserKey() {
  try {
    const user = JSON.parse(localStorage.getItem("user"));
    return user?.email ? `${STORAGE_KEY}_${user.email}` : STORAGE_KEY;
  } catch {
    return STORAGE_KEY;
  }
}

export function loadNotes() {
  try {
    const raw = localStorage.getItem(currentUserKey());
    const notes = raw ? JSON.parse(raw) : [];
    return notes.sort((a, b) => b.updatedAt - a.updatedAt);
  } catch {
    return [];
  }
}

function persist(notes) {
  localStorage.setItem(currentUserKey(), JSON.stringify(notes));
}

export function saveNote(note) {
  const notes = loadNotes();
  const now = Date.now();

  if (note.id) {
    const idx = notes.findIndex((n) => n.id === note.id);
    if (idx !== -1) {
      notes[idx] = { ...notes[idx], ...note, updatedAt: now };
      persist(notes);
      return notes[idx];
    }
  }

  const newNote = {
    id: `note-${now}-${Math.random().toString(36).slice(2, 7)}`,
    title: note.title || "",
    body: note.body || "",
    tag: note.tag || "General",
    updatedAt: now,
  };
  notes.push(newNote);
  persist(notes);
  return newNote;
}

export function deleteNote(id) {
  const notes = loadNotes().filter((n) => n.id !== id);
  persist(notes);
  return notes;
}
