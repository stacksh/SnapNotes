import { useState } from 'react';
import NoteEditor from './NoteEditor';
import NotesList from './NotesList';

export type Note = {
  id: string;
  title: string;
  content: string;
};

export default function NotesApp() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);

  const addNote = (note: Note) => {
    setNotes([note, ...notes]);
    setSelectedNoteId(note.id);
  };

  const updateNote = (updatedNote: Note) => {
    setNotes(notes.map(n => n.id === updatedNote.id ? updatedNote : n));
  };

  const deleteNote = (id: string) => {
    setNotes(notes.filter(n => n.id !== id));
    if (selectedNoteId === id) setSelectedNoteId(null);
  };

  const selectedNote = notes.find(n => n.id === selectedNoteId) || null;

  return (
    <div className="flex flex-col md:flex-row gap-4 p-4 max-w-4xl mx-auto">
      <NotesList
        notes={notes}
        selectedNoteId={selectedNoteId}
        onSelect={setSelectedNoteId}
        onDelete={deleteNote}
      />
      <NoteEditor
        note={selectedNote}
        onSave={selectedNote ? updateNote : addNote}
        onCreate={addNote}
      />
    </div>
  );
}
