import { useState, useEffect } from 'react';
import { Note } from './NotesApp';

interface NoteEditorProps {
  note: Note | null;
  onSave: (note: Note) => void;
  onCreate: (note: Note) => void;
}

export default function NoteEditor({ note, onSave, onCreate }: NoteEditorProps) {
  const [title, setTitle] = useState(note?.title || '');
  const [content, setContent] = useState(note?.content || '');

  useEffect(() => {
    setTitle(note?.title || '');
    setContent(note?.content || '');
  }, [note]);

  const handleSave = () => {
    if (!title && !content) return;
    const newNote: Note = {
      id: note?.id || Date.now().toString(),
      title,
      content,
    };
    if (note) {
      onSave(newNote);
    } else {
      onCreate(newNote);
      setTitle('');
      setContent('');
    }
  };

  return (
    <section className="w-full md:w-2/3 bg-white rounded-lg shadow p-4">
      <h2 className="text-xl font-bold mb-4">{note ? 'Edit Note' : 'New Note'}</h2>
      <input
        className="w-full mb-2 p-2 border rounded"
        type="text"
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <textarea
        className="w-full mb-2 p-2 border rounded min-h-[120px]"
        placeholder="Write your note here..."
        value={content}
        onChange={e => setContent(e.target.value)}
      />
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        onClick={handleSave}
      >
        {note ? 'Save Changes' : 'Add Note'}
      </button>
    </section>
  );
}
