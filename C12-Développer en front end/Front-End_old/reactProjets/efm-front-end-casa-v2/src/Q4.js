import "bootstrap/dist/css/bootstrap.css";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function Q4() {
  const lesPays = useSelector((state) => state.pays);

  return (
    <>
      <div>
        <h1>Liste des Années d'independances:</h1>
      </div>

      <ul>
        {lesPays.map((pAff, index) => {
         
          return (
            <li key={index}>
              <Link to={"/question3/".concat(pAff.indepYear)} > {pAff.indepYear}</Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
