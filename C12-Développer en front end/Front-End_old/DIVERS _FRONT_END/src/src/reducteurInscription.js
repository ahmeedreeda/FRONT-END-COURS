//reducer inscription 
import { ADD_INSCRIPTION, REMOVE_INSCRIPTION } from './TypesActions'

export default function inscriptionHistory(state = [], action) {
    if (action.type === ADD_INSCRIPTION) {
       
        return [...state,action.payload]
    }

    if (action.type === REMOVE_INSCRIPTION) {
       return state.filter(insc => insc.id.toString() !== action.payload.id.toString())
    }

    return state;
}
