import { combineReducers, configureStore } from "@reduxjs/toolkit";
import "./reducteurInscription";
import inscriptionHistory from "./reducteurInscription";
import notationHistory from "./reducteurNotes";

const etatInitial = {
  inscrsReducer: [
    { id: 1, nom: "ALAMI", filiere: "DEV" },
    { id: 2, nom: "IDRISSI", filiere: "TSC" },
  ],
  notesReducer: [
    { numNote: 1, nomModule: "mod1", note: 10 },
    { numNote: 2, nomModule: "mod1", note: 13 },
  ],
};

const reducEtab = combineReducers({
  inscrsReducer: inscriptionHistory,
  notesReducer: notationHistory,
});

export const store = configureStore({
  reducer: reducEtab,
  preloadedState: etatInitial,
});


