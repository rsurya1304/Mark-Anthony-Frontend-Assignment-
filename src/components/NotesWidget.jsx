import { useState } from 'react'
import { Notebook, Plus, Trash2 } from 'lucide-react'
import { useStore } from '../store/useStore'

function NotesWidget() {
  const notes = useStore((state) => state.notes)
  const addNote = useStore((state) => state.addNote)
  const updateNote = useStore((state) => state.updateNote)
  const deleteNote = useStore((state) => state.deleteNote)
  const clearNotes = useStore((state) => state.clearNotes)
  const [draft, setDraft] = useState('')

  const handleAdd = () => {
    if (!draft.trim()) return
    addNote(draft)
    setDraft('')
  }

  return (
    <section className="widget notes-widget">
      <div className="widget-heading">
        <div>
          <p className="widget-label">Notes</p>
          <h2>Saved locally</h2>
        </div>
        <Notebook size={30} />
      </div>

      <div className="note-composer">
        <textarea
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Write a quick memo..."
          rows="3"
        />
        <button type="button" className="primary-action" onClick={handleAdd}>
          <Plus size={18} />
          Add note
        </button>
      </div>

      <div className="notes-list">
        {notes.length === 0 ? (
          <p className="empty-state">No notes yet. Add one and refresh to see persistence.</p>
        ) : (
          notes.map((note) => (
            <article className="note-item" key={note.id}>
              <textarea
                value={note.body}
                onChange={(event) => updateNote(note.id, event.target.value)}
                rows="2"
                aria-label="Edit note"
              />
              <button
                type="button"
                className="icon-button danger"
                onClick={() => deleteNote(note.id)}
                title="Delete note"
              >
                <Trash2 size={16} />
              </button>
            </article>
          ))
        )}
      </div>

      {notes.length > 0 && (
        <button type="button" className="ghost-action stretch" onClick={clearNotes}>
          Clear all notes
        </button>
      )}
    </section>
  )
}

export default NotesWidget
