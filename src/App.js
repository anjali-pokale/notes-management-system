import './App.css';

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import AddNote from './components/AddNote';
import NotesList from './components/NotesList';
import EditNote from './components/EditNote';


function App() {
return (
<BrowserRouter>
<Navbar />
<Routes>
<Route path='/' element={<NotesList />} />
<Route path='/add' element={<AddNote />} />
<Route path='/edit/:id' element={<EditNote />} />
</Routes>
</BrowserRouter>
);
}


export default App;