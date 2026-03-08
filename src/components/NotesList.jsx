import React, { useContext, useMemo } from 'react';
import { NotesContext } from '../context/NotesContext';

const NotesList = () => {
  const { notes, toggleHighlight } = useContext(NotesContext);

  // Efficiently compute total
  const totalNotes = useMemo(() => notes.length, [notes]);

  return (
    <div>
      <p><strong>Total Notes: {totalNotes}</strong></p>
      {notes.map(note => (
        <div 
          key={note.id}
          onClick={() => toggleHighlight(note.id)}
          className={`note-item ${note.highlighted ? 'highlighted' : ''}`}
        >
          {note.text}
        </div>
      ))}
    </div>
  );
};

export default NotesList;