import React, { useState, useRef, useEffect, useContext } from 'react';
import { NotesContext } from '../context/NotesContext';

const NoteInput = () => {
  const [text, setText] = useState('');
  const { addNote } = useContext(NotesContext);
  const inputRef = useRef(null);

  // Auto-focus on load
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const handleSubmit = () => {
    if (!text.trim()) return;
    addNote(text);
    setText('');
  };

  return (
    <div style={{ marginBottom: '20px' }}>
      <input 
        ref={inputRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter note..."
      />
      <button onClick={handleSubmit}>Add Note</button>
    </div>
  );
};

export default NoteInput;