import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    stagiaires:[
        {
            numero:1,
            nomComplete:"sellak mohammed",
            filier:"dd",
            noteModules:[
                {
                    module:"m102",
                    moyModule:10
                },
                {
                    module:"m103",
                    moyModule:10
                }
            ]
        }
    ]
}

const stagiairesSlice = createSlice({
    name:"stagiaires",
    initialState,
    reducers: {
        addStg(state,action){
            console.log(action.payload)
            console.log(state)
            state.stagiaires.push(action.payload);
        },
        removeStg(state,action){
            console.log(state.stagiaires)
            state.stagiaires = state.stagiaires.filter(stg => stg.numero !== action.payload);
        }
    }
    
})

export const {addStg,removeStg} = stagiairesSlice.actions;
export default stagiairesSlice.reducer;