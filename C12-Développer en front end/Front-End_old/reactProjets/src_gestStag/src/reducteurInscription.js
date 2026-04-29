//reducer inscription 
import { ADD_INSCRIPTION, REMOVE_INSCRIPTION } from './TypesActions'


export default function inscriptionHistory(listInscription = [], action) {
    if (action.type === ADD_INSCRIPTION) {
        return [...listInscription, action.payload]
    }
    if (action.type === REMOVE_INSCRIPTION) {
        return listInscription.filter(insc => insc.id !== action.payload.id)
    }

    return listInscription;
}