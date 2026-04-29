//reducer inscription 
import { ADD_NOTE, REMOVE_NOTE } from './TypesActions'

export default function notationHistory(state = [], action) {
    if (action.type === ADD_NOTE) {
        return [...state, action.payload]
    }

    if (action.type === REMOVE_NOTE) {
       return state.filter(note => note.numNote.toString() !== action.payload.numNote.toString())
    }

    return state;
}