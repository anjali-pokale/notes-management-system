import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';


function NotesList() {
const [notes, setNotes] = useState([]);


useEffect(() => {
const data = JSON.parse(localStorage.getItem('notes')) || [];
setNotes(data);
}, []);


const deleteNote = (id) => {
const updatedNotes = notes.filter(note => note.id !== id);
setNotes(updatedNotes);
localStorage.setItem('notes', JSON.stringify(updatedNotes));
};
return (
<div className="notes-container">
  {notes.map(note => (
    <div className="note-card" key={note.id}>
      <h3>{note.title}</h3>
      <p>{note.description}</p>
      <small>{note.date}</small>

  <div className="note-actions">
    <Link to={`/edit/${note.id}`} className="btn edit-btn">
      Edit
    </Link>

    <button
      className="btn delete-btn"
      onClick={() => deleteNote(note.id)}
    >
      Delete
    </button>
  </div>

    </div>
  ))}
</div>

);
}


export default NotesList;