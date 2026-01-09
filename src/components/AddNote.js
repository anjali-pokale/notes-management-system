import { useState } from 'react';
import { useNavigate } from 'react-router-dom';


function AddNote() {
const [title, setTitle] = useState('');
const [description, setDescription] = useState('');
const navigate = useNavigate();


const handleSubmit = (e) => {
e.preventDefault();


if (!title || !description) {
alert('All fields are required');
return;
}


const notes = JSON.parse(localStorage.getItem('notes')) || [];
notes.push({
id: Date.now(),
title,
description,
date: new Date().toLocaleDateString()
});
localStorage.setItem('notes', JSON.stringify(notes));
navigate('/');
};


return (
  <div className="form-wrapper">
    <form className="note-form" onSubmit={handleSubmit}>
      <h2>Add New Note</h2>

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

      <button type="submit">Add Note</button>
    </form>
  </div>
);

}


export default AddNote;