import { createSlice } from "@reduxjs/toolkit";
export const counterSlice = createSlice({
    name: 'counter',
    initialState: {
        value: 0
    },
    reducer: {
        "incrementer": (state) => {
            state.value += 1;
        },
        "decrementer": (state) => {
            state.value -= 1;
        },
        incrementerByAmount: (state, action) => {
            state.value += action.payload;
        }
    }
});

export const {incrementer, decrementer, incrementerByAmount} = counterSlice.actions;
export default counterSlice.reducer;