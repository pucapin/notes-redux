import { createSlice } from "@reduxjs/toolkit";
import type { NoteSliceType } from "../../types/NoteSliceType";



const initialState: NoteSliceType = {
    noteList: [],
}

const NoteSlice = createSlice({
    name: "notes",
    initialState,
    reducers: {
        addNote: (state, action) => {
            state.noteList.push({
                id: Date.now(),
                title: action.payload.title,
                desc: action.payload.desc
            });
        },
        deleteNote: (state, action) => {
            state.noteList = state.noteList.filter((
                task => task.id !== action.payload
            ));
        },
    }
})

export const { addNote, deleteNote} = NoteSlice.actions;
export default NoteSlice.reducer;
