import { createSlice } from "@reduxjs/toolkit";
//import axios from "axios";
//import { useState, useEffect } from 'react';

const initialState = [
        {
            numero: 1,
            nomComplete: "sellak mohammed",
            filiere: "DEV",
            noteModules: [
                {
                    module: "m102",
                    moyModule: 13
                },
                {
                    module: "m103",
                    moyModule: 10
                }
            ]
        },
        {
            numero: 2,
            nomComplete: "HAMDAOUI Nabil",
            filiere: "TSC",
            noteModules: [
                {
                    module: "m102",
                    moyModule: 12
                },
                {
                    module: "m103",
                    moyModule: 15
                }
            ]
        }
    ];

//const baseURL = "http://localhost:3500/stagiaires";

const stagiairesSlice = createSlice({
    name: "stagiaires",
    initialState: initialState,
    reducers: {
        addStg(state, action) {
            console.log("rrrr", action.payload);
           state.push(action.payload)
         //  console.log(state, action.payload); 
            

   /*   try {
        let result = await axios.post(baseURL,action.payload);
        console.log(result.response.data);
      } catch (error) {
        console.error(error.response.data);     // NOTE - use "error.response.data` (not "error")
      }*/
        },

        removeStg(state, action) {
            console.log("mmmm", action.payload);
            const index = state.findIndex(stg => stg.numero !== Number(action.payload));
            console.log("ind---", index);
            state.stagiaires = state.filter(stg => stg.numero !== Number(action.payload));//[action.payload]);// = state.stagiaires.filter(stg => stg.numero !== parseInt(action.payload));

        }
    }

});

export const { addStg, removeStg } = stagiairesSlice.actions;
export default stagiairesSlice.reducer;

