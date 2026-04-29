const initialState = {
  value: 0
};

const reducteurCpt = (state = initialState, action) => {
    
    switch (action.type) {
        case "ADD":
          return {value:state.value + 1};
        case "REMOVE":
          return{value: state.value - 1};
        case "ADD10":
          return {value:state.value + 10};
        case "REMOVE10":
          return {value:state.value - 10};
        case "RESET":
          return {value:0};
        default:
          return state;
      }
 
};
export default reducteurCpt;



