import "./App.css";
import { add_inscription, remove_inscription, add_note, remove_note  } from "./Actions";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";

function App() {
  const lesInscriptions = useSelector((state) => state.inscrsRedc);
  const lesNotes = useSelector((state) => state.notesRedc);


  const dispatch = useDispatch();
  const [id, setID] = useState("");
  const [nom, setNom] = useState("");
  const [filiere, setFiliere] = useState("");

  const [numNote, setNumNote] = useState("");
  const [module, setModule] = useState("");
  const [note, setNote] = useState("");

  return (
    <div className="App">
      <label>ID:</label>{" "}
      <input type="text" onChange={(e) => setID(e.target.value)} />
      <br />
      <label>Nom:</label>{" "}
      <input type="text" onChange={(e) => setNom(e.target.value)} />
      <br />
      <label>Filiere:</label>
      <input type="text" onChange={(e) => setFiliere(e.target.value)} />
      <br />
      <button onClick={() => dispatch(add_inscription(id, nom, filiere))}>
      
        Ajouter
      </button>
      <button onClick={() => dispatch(remove_inscription(id))}>Supprimer inscription</button>
      <hr />
    //affichage des inscriptions
      <table>
        <thead>
          <tr>
            <td>Id Stagiaire</td>
            <td>Nom</td>
            <td>Filiere</td>
          </tr>
        </thead>
        <tbody>
          {lesInscriptions.map((insc, index) => (
            <tr key={index}>
              <td>{insc.id}</td>
              <td>{insc.nom}</td>
              <td>{insc.filiere}</td>
            </tr>
          ))}
        </tbody>
      </table>


      <hr />
      <label>numero:</label>{" "}
      <input type="text" onChange={(e) => setNumNote(e.target.value)} />
      <br />
      <label>Module:</label>{" "}
      <input type="text" onChange={(e) => setModule(e.target.value)} />
      <br />
      <label>note:</label>
      <input type="text" onChange={(e) => setNote(e.target.value)} />
      <br />
      <button onClick={() => dispatch(add_note(id, nom, filiere))}>
        Ajouter Note
      </button>
      <button onClick={() => dispatch(remove_note(numNote))}>Supprimer note</button>
      <hr />
      {console.log(lesInscriptions.toString())}
      <table>
        <thead>
          <tr>
            <td>num Note</td>
            <td>Module</td>
            <td>note</td>
          </tr>
        </thead>
        <tbody>
          {lesNotes.map((uneNote, index) => (
            <tr key={index}>
              <td>{uneNote.numNote}</td>
              <td>{uneNote.module}</td>
              <td>{uneNote.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
