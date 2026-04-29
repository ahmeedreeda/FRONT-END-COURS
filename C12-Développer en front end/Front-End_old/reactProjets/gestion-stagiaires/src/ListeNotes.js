import { useSelector } from "react-redux";

export default function ListeNotes() {
  const listeNotes = useSelector((state) => state.notationsRed);

  return (
    <div>
      <p> listes des Notes</p>

      <ul>
        {listeNotes.map((elm, index) => (
          <li key={index}> {elm.numero}</li>
        ))}
      </ul>
    </div>
  );
}
