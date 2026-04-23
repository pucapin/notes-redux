import { useSelector } from "react-redux/es/hooks/useSelector";
import  type { RootState } from "../../types/RootState";




export const SideBar = () => {
    
    const notes = useSelector((state: RootState) => state.noteReducer.noteList);


    return(
        <>
        <h2>Note data sidebar</h2>
        {notes.length == 0 ? (
            <p>no notes yet</p>
        ) :
        (
            <>
            <p>Number of notes: {notes.length}</p>
            <p>Last note added: {notes[notes.length - 1].title} {notes[notes.length - 1].desc}</p>
            </>
        )
        }
        
        </>
    )
}