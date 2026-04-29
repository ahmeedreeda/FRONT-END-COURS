import { useSelector } from "react-redux";

export default function ListeStagiaires() {
  const listeInscriptions = useSelector((state) => state.inscriptionsRed);

  return (
    <div>
      <p> listes des stagiaires</p>

      <ul>
        {listeInscriptions.map((elm, index) => (
          <li key={index}> {elm.nom}</li>
        ))}
      </ul>
    </div>
  );
}
