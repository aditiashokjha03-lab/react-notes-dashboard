import React from 'react';
import { NotesProvider } from './context/NotesContext';
import NoteInput from './components/NoteInput';
import NotesList from './components/NotesList';
import './App.css'; // Optional: For styling

function App() {
  return (
    <NotesProvider>
      <div className="app-container">
        <h2>Notes Dashboard</h2>
        <NoteInput />
        <hr />
        <NotesList />
      </div>
    </NotesProvider>
  );
}

export default App;
