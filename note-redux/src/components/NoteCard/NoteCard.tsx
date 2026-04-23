import type { NoteType } from "../../types/NoteType"
import { useDispatch} from "react-redux"
import { deleteNote } from "../../store/slices/NoteSlice";

export const NoteCard = ({id, title, desc}: NoteType) => {
    const dispatch = useDispatch();

    return (
        <>
        <h3>{title}</h3>
        <p>{desc}</p>
        <button onClick={() => dispatch(deleteNote(id))}>Delete</button>
        </>
    )
}