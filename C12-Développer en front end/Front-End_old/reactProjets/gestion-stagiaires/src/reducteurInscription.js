//reducer inscription
import {
  ADD_INSCRIPTION,
  REMOVE_INSCRIPTION,
  UPDATE_INSCRIPTION,
} from "./TypesActions";

export default function inscriptionHistory(state = [], action) {
  if (action.type === ADD_INSCRIPTION) {
    return [...state, action.payload];
  }

  if (action.type === REMOVE_INSCRIPTION) {
    return state.filter(
      (insc) => insc.id.toString() !== action.payload.id.toString()
    );
  }
  if (action.type === UPDATE_INSCRIPTION) {
    //acceder à l'element
    const inscript = action.payload;
    const inscriptModif = state.find((insc) => insc.id === inscript.id);
    if (inscriptModif) {
      inscriptModif.nom = inscript.nom;
      inscriptModif.filiere = inscript.filiere;
    }
  
  }
  return state;
}
