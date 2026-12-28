import { useState, useEffect } from "react";
import { TrashIcon, DotsIcon, PlusIcon } from "./Icons";
import TagChip from "./TagChip";
import DropdownMenu from "./DropdownMenu";
import { renderMarkdown } from "../utils/markdownRenderer";
import { normalizeNote } from "../utils/normalizeNote";
import { softDeleteNote, updateNote, duplicateNote } from "../services/api";
import { TAGS } from "../data/constants";

export default function NoteEditor({
  note,
  setAllNotes,
  setTrashNotes,
  setSelectedNote,
}) {
  const [saved, setSaved] = useState(false);
  const [tags, setTags] = useState([]);
  const [showTagDropdown, setShowTagDropdown] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState("");
  const [title, setTitle] = useState("");

  useEffect(() => {
    if (note) {
      setTitle(note.title || "");
      setContent(note.content || "");
      setTags(note.tags || []);
    }
  }, [note]);

  async function saveNote(tagsToSave, contentToSave = content) {
    try {
      const { data } = await updateNote(note.id, {
        title,
        content: contentToSave,
        tags: tagsToSave.map((t) => t.name), // convert UI → DB format
        isPinned: note.pinned,
      });

      const updated = normalizeNote(data);

      setAllNotes((prev) => prev.map((n) => (n.id === note.id ? updated : n)));
      setSelectedNote(updated);

      setSaved(true);
      setTimeout(() => setSaved(false), 1500);
    } catch (err) {
      console.error("Failed to update note:", err);
    }
  }

  const handleAddTag = (tag) => {
    if (tags.some((t) => t.name === tag.name)) return;

    const updatedTags = [...tags, tag];
    setTags(updatedTags);
    setShowTagDropdown(false);
    saveNote(updatedTags);
  };

  const handleDelete = async () => {
    try {
      await softDeleteNote(note.id);

      setAllNotes((prev) => prev.filter((n) => n.id !== note.id));
      setTrashNotes((prev) => [{ ...note, deleted: true }, ...prev]);
      setSelectedNote(null);
    } catch (err) {
      console.error("Failed to delete note:", err);
    }
  };

  const handleDuplicate = async (close) => {
    try {
      const { data } = await duplicateNote(note.id);
      const copy = normalizeNote(data);

      setAllNotes((prev) => [copy, ...prev]);
      setSelectedNote(copy);
      close();
    } catch (err) {
      console.error("Failed to duplicate note:", err);
    }
  };

  if (!note) return null;

  return (
    <div className="editor-panel">
      {/* Top action bar */}
      <div className="editor-topbar">
        <button
          className="editor-icon-btn"
          title="Delete"
          onClick={handleDelete}
        >
          <TrashIcon />
        </button>

        <DropdownMenu
          trigger={
            <button className="editor-icon-btn" title="More">
              <DotsIcon />
            </button>
          }
        >
          {({ close }) => (
            <>
              <button
                onClick={() => {
                  close();
                  if (!window.confirm("Clear this note's content?")) return;
                  setContent("");
                  saveNote(tags, "");
                }}
              >
                Clear content
              </button>

              <button onClick={() => handleDuplicate(close)}>
                Duplicate Note
              </button>
            </>
          )}
        </DropdownMenu>
      </div>

      <button
        className="editor-icon-btn"
        onClick={() => setIsEditing((v) => !v)}
      >
        {isEditing ? "Preview" : "Edit"}
      </button>

      {/* Note content */}
      <div className="editor-content">
        {isEditing ? (
          <textarea
            className="editor-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            rows={1}
            style={{
              width: "100%",
              fontSize: 22,
              fontWeight: 700,
              border: "none",
              outline: "none",
              background: "transparent",
              color: "var(--text-primary)",
              resize: "none",
            }}
          />
        ) : (
          <div className="editor-title">{title}</div>
        )}

        <div className="editor-tags">
          {tags.map((tag) => (
            <TagChip key={tag.name} tag={tag} />
          ))}

          <div style={{ position: "relative" }}>
            <button
              className="add-tag-btn"
              onClick={() => setShowTagDropdown((v) => !v)}
            >
              <PlusIcon />
              Add tag
            </button>

            {showTagDropdown && (
              <div
                style={{
                  position: "absolute",
                  color: "green",
                  top: "100%",
                  left: 0,
                  background: "var(--white)",
                  border: "1px solid var(--border)",
                  borderRadius: 8,
                  marginTop: 6,
                  width: 180,
                  maxHeight: 200,
                  overflowY: "auto",
                  zIndex: 1000,
                }}
              >
                {TAGS.map((tag) => (
                  <div
                    key={tag.name}
                    onClick={() => handleAddTag(tag)}
                    style={{
                      padding: "8px 10px",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    <span
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        background: tag.color,
                      }}
                    />
                    {tag.name}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {isEditing ? (
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="editor-textarea"
            style={{
              width: "100%",
              height: "100%",
              background: "transparent",
              border: "none",
              outline: "none",
              fontSize: 14,
              color: "var(--text-primary)",
              lineHeight: 1.6,
              fontFamily: "inherit",
              resize: "none",
            }}
          />
        ) : (
          <div>{renderMarkdown(content)}</div>
        )}
      </div>

      {/* Footer */}
      <div className="editor-footer">
        <span className="editor-footer-meta">Last updated: {note.time}</span>
        <button className="save-btn" onClick={() => saveNote(tags)}>
          {saved ? "Saved ✓" : "Save"}
        </button>
      </div>
    </div>
  );
}
