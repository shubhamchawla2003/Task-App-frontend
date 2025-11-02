import { useState } from "react";
import API from "../api/url.js";
import { createContext } from "react";
import { useEffect } from "react";

export const NoteContext = createContext();

export const NoteProvider = ({ children }) => {
    const[notes, setNotes] = useState([]);
    const[loading, setLoading] = useState(false);

//fetch all notes
const  getNotes = async () => {
    setLoading(true);
    try {
        const response = await API.get('/get-notes');
        setNotes(response.data.notes);
    } catch (error) {
        console.error("Error fetching notes:", error);
    }
    setLoading(false);
}

useEffect(() => {
    getNotes();
}, []);


//create note
const createNote = async (note) => {
    try {
        const response = await API.post('/create', note);
        
        const newNote = response.data.note;
        console.log('Note created successfully:', newNote);
        setNotes((prev) => [newNote, ...prev]);
    } catch (error) {
        console.error('Error creating note:', error);
    }
}

//update note
const updateNote = async (id, note) => {
    try {
        const response = await API.put(`/update/${id}`, note);
        const updated = response.data.note;
        setNotes((prev) => prev.map((n) => (n._id === id ? updated : n)));
    } catch (error) {
        console.error('Error updating note:', error);
    }
}

//delete note
const deleteNote = async (id) => {
    try {
        await API.delete(`/delete/${id}`);
        setNotes((prev) => prev.filter((n) => n._id !== id));
    } catch (error) {
        console.error('Error deleting note:', error);
    }
}

return (
    <NoteContext.Provider value={{notes,loading,createNote, updateNote, deleteNote}}>
        {children}
    </NoteContext.Provider>
)
};