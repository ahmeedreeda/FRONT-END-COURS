
import "bootstrap/dist/css/bootstrap.css";
import { useState } from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import logo from "./logo.svg";
export default function Q6() {
  const [codeP, setCodePays] = useState("Europe");
  const lesPays = useSelector((state) => state.pays);
  const lesContinents = useSelector((state) => state.pays).map(
    (p) => p.continent
  );

let lesPaysFiltree = [];
  console.log(codeP);
  function handelChange(e) {
    //recup code pays, chercher pays


    const  lesPaysFiltree = lesPays.filter(
      (p) => p.continent.toLowerCase() === codeP.toLowerCase())
  }

  return (
    <>
      <div className="row">
        <h1 className="col-12">Liste des pays filtré par continent ou ville:</h1>
      </div>

      <form>
        selectionner un pays:
        <select value={codeP} onChange={(e) => { setCodePays(e.target.value); handelChange(); }} >
          {
            lesContinents.map((ct, index) => (
              <option key={index} value={ct}>{ct}</option>))
          }
        </select>
      </form>
      <div className="row justify-content-around">
        {lesPaysFiltree.map((pAff, index) => (
          <div key={index} className="card col-3 m-2">
            <img
              className="card-img-top w-100 h-50 "
              src={logo}
              alt="Card image cap"
            />

            <div className="card-body">
              <h5 className="card-title bg-warning">{pAff.name}</h5>
              <p className="card-text">Superficie: {pAff.surfaceArea}</p>
              <p className="card-text">Population: {pAff.population}</p>
              <p className="card-text">Anne Indep: {pAff.indepYear}</p>

              <a href="#" className="btn btn-primary">
                Go somewhere
              </a>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

