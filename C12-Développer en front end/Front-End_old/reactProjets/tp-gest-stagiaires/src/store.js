import { configureStore } from "@reduxjs/toolkit"; 
import stagiairesReducer  from "./stagiairesSlice";

const store = configureStore({
    reducer: {
        stagiairesR: stagiairesReducer,
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware(),
})

export default store;