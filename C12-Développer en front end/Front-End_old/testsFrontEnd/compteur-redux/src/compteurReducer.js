const initialState = {
    value: 0
}
export default function compteurReducer(state = initialState, action) { // l'état initial est un tableau vide
    if (action.type === "incrementer") {
        return {
            value: state.value + 1
        }


    } else if (action.type === "decrementer") {
        return {
            value: state.value - 1
        }
    }
    return state; // permet de revenir à l'état initial l'action n'est pas pris en compte
}