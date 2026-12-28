import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import NoteList from "../components/NoteList";
import NoteEditor from "../components/NoteEditor";
import CreateNoteModal from "../components/CreateNoteModal";
import styles from "../styles/styles";
import responsive from "../styles/responsive";
import { getNotes, getTrashNotes, updateNote } from "../services/api";
import { normalizeNote } from "../utils/normalizeNote";

const emptyDraft = { title: "", content: "", tags: [], isPinned: false };

const getTags = (notes) => {
  const tagMap = {};

  notes.forEach((note) => {
    if (!note.tags || note.deleted) return;

    note.tags.forEach((tag) => {
      if (!tagMap[tag.name]) {
        tagMap[tag.name] = { name: tag.name, color: tag.color, count: 0 };
      }
      tagMap[tag.name].count += 1;
    });
  });

  return Object.values(tagMap);
};

export default function App() {
  const [activeNav, setActiveNav] = useState("All Notes");
  const [selectedNote, setSelectedNote] = useState(null);
  const [darkMode, setDarkMode] = useState(true);
  const [search, setSearch] = useState("");
  const [allNotes, setAllNotes] = useState([]);
  const [trashNotes, setTrashNotes] = useState([]);
  const [activeTag, setActiveTag] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [draftNote, setDraftNote] = useState(emptyDraft);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const res = await getNotes();
        setAllNotes(res.data.map(normalizeNote));
      } catch (err) {
        console.error("All notes error:", err);
      }
    };

    fetchAll();
  }, []);

  useEffect(() => {
    const fetchTrash = async () => {
      try {
        const res = await getTrashNotes();
        setTrashNotes(res.data.map(normalizeNote));
      } catch (err) {
        console.error("Trash notes error:", err);
      }
    };

    fetchTrash();
  }, []);

  useEffect(() => {
    document.body.classList.toggle("dark", darkMode);
  }, [darkMode]);

  // Close the mobile menu after choosing something in it
  useEffect(() => {
    setMenuOpen(false);
  }, [activeNav, activeTag, isModalOpen]);

  const handleCreateClick = () => {
    setDraftNote(emptyDraft);
    setIsModalOpen(true);
  };

  const notes = activeNav === "Trash" ? trashNotes : allNotes;

  const navItems = [
    { label: "All Notes", count: allNotes.filter((n) => !n.deleted).length },
    {
      label: "Pinned",
      count: allNotes.filter((n) => n.pinned && !n.deleted).length,
    },
    { label: "Trash", count: trashNotes.length },
  ];

  const tags = getTags([...allNotes, ...trashNotes]);

  const filteredNotes = notes.filter((n) => {
    if (activeNav === "Pinned" && (!n.pinned || n.deleted)) return false;

    const matchesSearch =
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.preview.toLowerCase().includes(search.toLowerCase());

    const matchesTag = !activeTag || n.tags.some((t) => t.name === activeTag);

    return matchesSearch && matchesTag;
  });

  const handleTogglePin = async (noteOrId) => {
    try {
      const id = typeof noteOrId === "string" ? noteOrId : noteOrId?.id;
      const current = allNotes.find((n) => n.id === id);
      if (!current) return;

      const { data } = await updateNote(id, { isPinned: !current.pinned });

      setAllNotes((prev) =>
        prev.map((n) => (n.id === id ? { ...n, pinned: data.isPinned } : n)),
      );
    } catch (err) {
      console.error("Failed to toggle pin:", err);
    }
  };

  return (
    <>
      <style>{styles + responsive}</style>

      <div
        className={`recall-app ${menuOpen ? "menu-open" : ""} ${
          selectedNote ? "note-open" : ""
        }`}
      >
        <div className="mobile-bar">
          {selectedNote ? (
            <button onClick={() => setSelectedNote(null)}>← Notes</button>
          ) : (
            <button onClick={() => setMenuOpen(true)}>☰ Menu</button>
          )}
        </div>

        <Sidebar
          activeNav={activeNav}
          onNavChange={setActiveNav}
          search={search}
          onSearchChange={setSearch}
          darkMode={darkMode}
          onDarkModeToggle={() => setDarkMode((d) => !d)}
          activeTag={activeTag}
          onTagSelect={setActiveTag}
          onCreateNote={handleCreateClick}
          notes={notes}
          navItems={navItems}
          tags={tags}
        />

        <NoteList
          notes={filteredNotes}
          selectedNote={selectedNote}
          onSelectNote={setSelectedNote}
          onTogglePin={handleTogglePin}
        />

        <NoteEditor
          note={selectedNote}
          setAllNotes={setAllNotes}
          setTrashNotes={setTrashNotes}
          setSelectedNote={setSelectedNote}
        />

        <CreateNoteModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          draftNote={draftNote}
          setDraftNote={setDraftNote}
          setAllNotes={setAllNotes}
          setSelectedNote={setSelectedNote}
        />

        <div className="backdrop" onClick={() => setMenuOpen(false)} />
      </div>
    </>
  );
}
