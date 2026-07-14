import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Trash2, Search, StickyNote } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "./Footer";
import { loadNotes, saveNote, deleteNote } from "../utils/notesStorage";
import "./Notes.css";

const TAGS = ["General", "Roadmap", "Challenge", "Project", "Interview"];

export default function Notes() {
  const navigate = useNavigate();
  const [notes, setNotes] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [query, setQuery] = useState("");
  const [draftTitle, setDraftTitle] = useState("");
  const [draftBody, setDraftBody] = useState("");
  const [draftTag, setDraftTag] = useState("General");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }
    const loaded = loadNotes();
    setNotes(loaded);
    if (loaded.length) selectNote(loaded[0]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = useMemo(() => {
    if (!query.trim()) return notes;
    const q = query.toLowerCase();
    return notes.filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.body.toLowerCase().includes(q) ||
        n.tag.toLowerCase().includes(q)
    );
  }, [notes, query]);

  const selectNote = (note) => {
    setActiveId(note.id);
    setDraftTitle(note.title);
    setDraftBody(note.body);
    setDraftTag(note.tag);
  };

  const newNote = () => {
    setActiveId(null);
    setDraftTitle("");
    setDraftBody("");
    setDraftTag("General");
  };

  const handleSave = () => {
    if (!draftTitle.trim() && !draftBody.trim()) return;
    const saved = saveNote({
      id: activeId,
      title: draftTitle,
      body: draftBody,
      tag: draftTag,
    });
    const refreshed = loadNotes();
    setNotes(refreshed);
    setActiveId(saved.id);
  };

  const handleDelete = (id) => {
    const refreshed = deleteNote(id);
    setNotes(refreshed);
    if (activeId === id) {
      if (refreshed.length) selectNote(refreshed[0]);
      else newNote();
    }
  };

  return (
    <div className="notes-page">
      <Navbar />

      <div className="notes-shell container">
        <div className="notes-header">
          <h1>
            My <span className="gradient-text">Notes</span>
          </h1>
          <p>Capture what you learn while it's fresh — searchable, tagged, and yours.</p>
        </div>

        <div className="notes-layout">
          {/* Sidebar */}
          <div className="notes-sidebar sp-panel">
            <div className="notes-search">
              <Search size={15} />
              <input
                type="text"
                placeholder="Search notes..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <button className="btn btn-primary w-100 notes-new-btn" onClick={newNote}>
              <Plus size={15} className="me-1" /> New Note
            </button>

            <div className="notes-list">
              {filtered.length === 0 ? (
                <div className="notes-empty">
                  <StickyNote size={26} />
                  <p>No notes found.</p>
                </div>
              ) : (
                filtered.map((n) => (
                  <div
                    key={n.id}
                    className={`notes-list-item${n.id === activeId ? " active" : ""}`}
                    onClick={() => selectNote(n)}
                  >
                    <div className="notes-list-item-top">
                      <span className="notes-list-title">{n.title || "Untitled"}</span>
                      <button
                        className="notes-delete-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(n.id);
                        }}
                        aria-label="Delete note"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <span className="notes-list-tag">{n.tag}</span>
                    <p className="notes-list-snippet">
                      {n.body?.slice(0, 60) || "No content yet"}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Editor */}
          <div className="notes-editor sp-panel">
            <input
              className="notes-title-input"
              type="text"
              placeholder="Note title..."
              value={draftTitle}
              onChange={(e) => setDraftTitle(e.target.value)}
            />

            <div className="notes-tag-row">
              {TAGS.map((tag) => (
                <button
                  key={tag}
                  className={`notes-tag-chip${draftTag === tag ? " active" : ""}`}
                  onClick={() => setDraftTag(tag)}
                  type="button"
                >
                  {tag}
                </button>
              ))}
            </div>

            <textarea
              className="notes-body-input"
              placeholder="Write what you learned, code snippets, links, questions..."
              value={draftBody}
              onChange={(e) => setDraftBody(e.target.value)}
              rows={14}
            />

            <div className="notes-editor-actions">
              <button className="btn btn-primary" onClick={handleSave}>
                {activeId ? "Save Changes" : "Save Note"}
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
