import {
  ADD_INSCRIPTION,
  REMOVE_INSCRIPTION,
  UPDATE_INSCRIPTION,
  ADD_NOTE,
  REMOVE_NOTE,
  UPDATE_NOTE,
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
export function update_inscription(idStg, nomStg, filiereStg) {
  return {
    //retour d'une action
    type: UPDATE_INSCRIPTION,
    payload: {
      id: idStg,
      nom: nomStg,
      filiere: filiereStg,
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

export function update_note(numNote, module, note) {
  return {
    //retour d'une action
    type: UPDATE_NOTE,
    payload: {
      numNote: numNote,
      module: module,
      note: note,
    },
  };
}
