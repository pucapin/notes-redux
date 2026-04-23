import { configureStore } from "@reduxjs/toolkit";
import noteReducer from './slices/NoteSlice';
// Se importa el noteReducer exportado como default !!!

export const store = configureStore({
    reducer: {
        noteReducer: noteReducer
    },
});