//reducer inscription 
import { ADD_NOTE, REMOVE_NOTE, UPDATE_NOTE } from './TypesActions'

export default function notationHistory(state = [], action) {
    if (action.type === ADD_NOTE) {
        return [...state, action.payload]
    }

    if (action.type === REMOVE_NOTE) {
       return state.filter(note => note.numNote.toString() !== action.payload.numNote.toString())
    }

    if (action.type === UPDATE_NOTE) {
       //acceder à l'element
        const notee = action.payload;
        //const ind = state.indexOf(action.payload);
        const noteModif = state.find((nt) => nt.numNote === notee.numNote);
        
        if (noteModif) {
            noteModif.module = notee.module;
            noteModif.note = noteModif.note;
        }
        // alert(ind);
        //
      }
      
    

    return state;
}