import { configureStore } from "@reduxjs/toolkit"
import "./reducteurInscription";
import inscriptionHistory from "./reducteurInscription";

const etatInitial = [
    { id: 1, nom: "ALAMI", filiere: "DEV" }
]

const store = configureStore(

    {
        reducer: inscriptionHistory,
        preloadedState: etatInitial
    }

)

console.log(store.getState());