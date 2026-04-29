import { configureStore } from "@reduxjs/toolkit";
import {stgRed} from "./stgSlice";

const store = configureStore({
    reducer:{
        stg:stgRed,
    }
})

export default store;