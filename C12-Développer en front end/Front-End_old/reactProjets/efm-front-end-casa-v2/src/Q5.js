import { useState } from "react";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { addVille } from "./store";

export default function Q5() {
  const lesPays = useSelector((state) => state.pays);
  const [nomV, setNomVille] = useState("");
  const [districtV, setDistVille] = useState("");
  const [popV, setPopultionVille] = useState(0);
  const [estCap, setEstCapital] = useState(false);
  const [codePays, setCodePays] = useState();
  const dispatch = useDispatch();
  function handelClick() {
    //recup code pays, chercher pays
    console.log(codePays);
    const vll = {
      name: nomV,
      district: districtV,
      population: popV,
      capital: estCap
    };
    dispatch(addVille([codePays, vll]));
  }
  return (
    <div>
      <p>Ajouter ville</p>
      <form>
        <select value={codePays} onChange={(e) => setCodePays(e.target.value)}>
          {
            lesPays.map((pAff, index) => (
              <option key={index} value={pAff.code}>{pAff.name}</option>))
          }
        </select>
        <div>
          Nom ville: <input type="text" value={nomV} onChange={(e) => setNomVille(e.target.value)} /><br />
          District ville: <input type="text" value={districtV} onChange={(e) => setDistVille(e.target.value)} /><br />
          Population ville: <input type="text" value={popV} onChange={(e) => setPopultionVille(e.target.value)} /><br />
          est capital:  <input type="checkbox" name="cap" id="cap" checked={estCap} onChange={(e) => setEstCapital(e.target.value)} />

        </div>
        <button type="button" onClick={handelClick}>Ajouter ville</button>

      </form>
    </div>
  );
}