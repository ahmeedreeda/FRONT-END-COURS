
import { useSelector, useDispatch } from "react-redux";
import Navbar from "./NavBar";
/*
const actionAdd = () => {
  return { type: "ADD" };
};
const actionREMOVE = () => {
  return { type: "REMOVE" };
};

const actionADD10 = () => {
  return { type: "ADD10" };
};
const actionREMOVE10 = () => {
  return { type: "REMOVE10" };
};
const actionRESET = () => {
  return { type: "RESET" };
};
*/
export default function Compteur() {
  const compteur = useSelector((state) => state.value);
  const dispatch = useDispatch();
  return (
    <div>
        <Navbar/>
      <p id="render-store">{compteur}</p>
      <button id="add" onClick={() => dispatch({ type: "ADD" })}>
        ADD 1
      </button>
      <button id="remove" onClick={()=>dispatch({ type: "REMOVE" })}>
        REMOVE 1
      </button>
      <button id="add10" onClick={()=>dispatch({ type: "ADD10" })}>
        ADD 10
      </button>
      <button id="remove10" onClick={()=>dispatch({ type: "REMOVE10" })}>
        REMOVE 10
      </button>
      <button id="reset" onClick={()=>dispatch({ type: "RESET" })}>
        RESET
      </button>
    </div>
  );
}
