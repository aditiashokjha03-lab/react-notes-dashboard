import React, { createContext, useState, useEffect } from 'react';

export const NotesContext = createContext();

export const NotesProvider = ({ children }) => {
  const [notes, setNotes] = useState([]);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('notes-data')) || [];
    setNotes(saved);
  }, []);

  // Save to localStorage when notes change
  useEffect(() => {
    localStorage.setItem('notes-data', JSON.stringify(notes));
  }, [notes]);

  const addNote = (text) => {
    setNotes([...notes, { id: Date.now(), text, highlighted: false }]);
  };

  const toggleHighlight = (id) => {
    setNotes(notes.map(n => n.id === id ? { ...n, highlighted: !n.highlighted } : n));
  };

  return (
    <NotesContext.Provider value={{ notes, addNote, toggleHighlight }}>
      {children}
    </NotesContext.Provider>
  );
};