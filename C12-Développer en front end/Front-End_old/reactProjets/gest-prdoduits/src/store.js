import { configureStore, createSlice } from "@reduxjs/toolkit";
const initialState = [
  { id: 1, nom: "ALAMI" },
  { id: 2, nom: "IDRISSI" },
];
const sliceProduits = createSlice({
  // le nom du slice
  name: "produit",
  // le state initial
  initialState: initialState,
  // reducers permet de définir les actions et le reducer
  reducers: {
    // l'action toggle ('theme/toggle')
    ajouterProduit: (state, action) => {
      const prod = { id: action.payload.id, nom: action.payload.nom};
      state.push(prod);
    },
    // l'action set ('theme/set')
    supprimerProduit: (state, action) => {
      state = state.filter((prd) => prd.id.toString() !== action.payload.id.toString());
    },
    modifierProduit: (state, action) => {
      const unProd = state.find((prd) => prd.id === action.payload);
      unProd.nom = action.payload.nom;
    },
  },
});

export const {ajouterProduit, modifierProduit, supprimerProduit} = sliceProduits.actions;

export const store = configureStore({
  reducer: {
    prodRed: sliceProduits.reducer,
  },
});
