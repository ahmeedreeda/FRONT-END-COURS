import "bootstrap/dist/css/bootstrap.css";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import logo from "./logo.svg";
export default function Q3() {
  const { annee } = useParams();

  const lesPays = useSelector((state) => state.pays).filter(
    (p) => p.indepYear === parseInt(annee)
  );

  return (
    <>
      <div className="row">
        <h1 className="col-12">Liste des pays:</h1>
      </div>
      <div className="row justify-content-around">
        {lesPays.map((pAff, index) => (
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
              <div>
                <h1>Villes:</h1>
                {
                  pAff.cities.map((v, index) => (
                    <p key={index}>{v.name} {v.population} </p>
                  ))
                }
              </div>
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
