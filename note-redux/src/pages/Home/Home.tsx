import { useDispatch, useSelector } from "react-redux";
import { addNote } from "../../store/slices/NoteSlice";
import { NoteCard } from "../../components/NoteCard/NoteCard";
import { SideBar } from "../../components/SideBar/SideBar";
import type { RootState } from "../../types/RootState";
import { useState } from "react";
import './Home.css'

export const Home = () => {
  const dispatch = useDispatch(); //Dice la acción o función que se va a ejecutar...
  const notes = useSelector((state: RootState) => state.noteReducer.noteList); // Acceder a la lista de notas por medio de state, con el reducer y luego la lista.
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    // Se usa dispatch para acceder a la función addNote
    dispatch(
      addNote({
        title: title,
        desc: desc,
      }),
    );
  };

  return (
    <div className="home">
      <section className="notes">
      <h2>Add new note</h2>
      <form
        onSubmit={handleSubmit}
      >
        <input type="text" name="title" id="title" placeholder="Title..." onChange={(e) => setTitle(e.target.value)}/>
        <input type="text" name="desc" id="desc" placeholder="Description..." onChange={(e) => setDesc(e.target.value)}/>
        <button type="submit">Add note</button>
      </form>

      <h2>My notes :D</h2>
      {notes.length === 0 ? <p>no notes yet</p> : 
      notes.map((note) => (
        <NoteCard
          id={note.id}
          key={note.id}
          title={note.title}
          desc={note.desc}
        />
      ))}
      </section>
      <section className="sidebar">
      <SideBar></SideBar>
      </section>

    </div>
  );
};
