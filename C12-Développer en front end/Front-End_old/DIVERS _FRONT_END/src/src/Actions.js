import {
  ADD_INSCRIPTION,
  REMOVE_INSCRIPTION,
  ADD_NOTE,
  REMOVE_NOTE,
} from "./TypesActions";

export function add_inscription(idStg, nomStg, filiereStg) {
  return {
    type: ADD_INSCRIPTION,
    payload: {
      id: idStg,
      nom: nomStg,
      filiere: filiereStg,
    },
  };
}

export function remove_inscription(idStg) {
  return {
    //retour d'une action
    type: REMOVE_INSCRIPTION,
    payload: {
      id: idStg,
    },
  };
}

export function add_note(numNote, module, note) {
  return {
    type: ADD_NOTE,
    payload: { numNote: numNote, module: module, note: note },
  };
}

export function remove_note(numNote) {
  return {
    //retour d'une action
    type: REMOVE_NOTE,
    payload: {
      numNote: numNote,
    },
  };
}
/*
 export function update_note(idNote) {

        return { //retour d'une action
            type: ADD_INSCRIPTION,
            paload: {
                id: idStg,
                nom: nomStg,
                filiere: filiereStg
            }
        }

}
*/
