import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';


function EditNote() {
const { id } = useParams();
const navigate = useNavigate();
const [title, setTitle] = useState('');
const [description, setDescription] = useState('');


useEffect(() => {
const notes = JSON.parse(localStorage.getItem('notes')) || [];
const note = notes.find(n => n.id == id);
if (note) {
setTitle(note.title);
setDescription(note.description);
}
}, [id]);
const updateNote = (e) => {
e.preventDefault();
const notes = JSON.parse(localStorage.getItem('notes')) || [];


const updatedNotes = notes.map(n =>
n.id == id ? { ...n, title, description } : n
);


localStorage.setItem('notes', JSON.stringify(updatedNotes));
navigate('/');
};


return (
  <div className="form-wrapper">
    <form className="note-form" onSubmit={updateNote}>
      <h2>Edit Note</h2>

      <input
        type="text"
        placeholder="Enter note title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Enter note description"
        value={description}
        onChange={e => setDescription(e.target.value)}
      ></textarea>

      <button type="submit">Update Note</button>
    </form>
  </div>
);

}


export default EditNote;