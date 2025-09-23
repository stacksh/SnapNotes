import { Note } from './NotesApp';

interface NotesListProps {
  notes: Note[];
  selectedNoteId: string | null;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function NotesList({ notes, selectedNoteId, onSelect, onDelete }: NotesListProps) {
  return (
    <aside className="w-full md:w-1/3 bg-white rounded-lg shadow p-4">
      <h2 className="text-xl font-bold mb-4">Notes</h2>
      <ul>
        {notes.length === 0 && <li className="text-gray-400">No notes yet.</li>}
        {notes.map(note => (
          <li key={note.id} className={`flex items-center justify-between mb-2 p-2 rounded cursor-pointer ${selectedNoteId === note.id ? 'bg-blue-100' : ''}`}
              onClick={() => onSelect(note.id)}>
            <span className="font-medium">{note.title || 'Untitled'}</span>
            <button className="ml-2 text-red-500 hover:text-red-700" onClick={e => { e.stopPropagation(); onDelete(note.id); }}>Delete</button>
          </li>
        ))}
      </ul>
    </aside>
  );
}
