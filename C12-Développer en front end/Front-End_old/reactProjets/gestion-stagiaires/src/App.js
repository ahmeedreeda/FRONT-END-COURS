import "./App.css";
import {
  add_inscription,
  remove_inscription,
  update_inscription,
  add_note,
  remove_note,
  update_note,
} from "./Actions";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";

function App() {
  const lesInscriptions = useSelector((state) => state.inscrsReducer);
  const lesNotes = useSelector((state) => state.notesReducer);

  const dispatch = useDispatch();
  const [id, setID] = useState("");
  const [nom, setNom] = useState("");
  const [filiere, setFiliere] = useState("");

  const [onModif, setOnModif] = useState(false);
  const [newId, setNewId] = useState("");
  const [newNom, setNewNom] = useState("");
  const [newFiliere, setNewFiliere] = useState("");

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
      <hr />
      //affichage des inscriptions
      <table>
        <thead>
          <tr>
            <td>Id Stagiaire</td>
            <td>Nom</td>
            <td>Filiere</td>
            <td>action</td>
          </tr>
        </thead>
        <tbody>
          {lesInscriptions.map((insc, index) => (
            <tr key={index}>
              <td>{insc.id}</td>

              <td>
                {insc.nom}
                {onModif && insc.id == newId && (
                  <input
                    type="text"
                    onChange={(e) => setNewNom(e.target.value)}
                  />
                )}
              </td>
              <td>
                {insc.filiere}
                {onModif && insc.id == newId && (
                  <input
                    type="text"
                    onChange={(e) => setNewFiliere(e.target.value)}
                  />
                )}
              </td>
              <td>
                {!onModif && (
                  <>
                    <button
                      onClick={() => {
                        setOnModif(true);
                        setNewId(insc.id);
                      }}
                    >
                      Modifier inscription
                    </button>&nbsp;  &nbsp;   
                    <button
                      onClick={() => dispatch(remove_inscription(insc.id))}
                    >
                      supprimer inscription
                    </button>
                  </>
                )}

                {onModif && insc.id == newId && (
                  <button
                    onClick={() => {
                      setOnModif(false);
                      dispatch(update_inscription(newId, newNom, newFiliere));
                    }}
                  >
                    Enregistrer
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <hr />
      <label>numero note:</label>{" "}
      <input type="text" onChange={(e) => setNumNote(e.target.value)} />
      <br />
      <label>Nom Module:</label>{" "}
      <input type="text" onChange={(e) => setModule(e.target.value)} />
      <br />
      <label>note:</label>
      <input type="text" onChange={(e) => setNote(e.target.value)} />
      <br />
      <button onClick={() => dispatch(add_note(numNote, module, note))}>
        Ajouter note
      </button>
      <button onClick={() => dispatch(remove_note(id))}>Supprimer note</button>
      <button onClick={() => dispatch(update_note(numNote, module, note))}>
        Modifier note
      </button>
      //affichage des Notes
      <table>
        <thead>
          <tr>
            <td>Numéro de notes</td>
            <td>Module</td>
            <td>note</td>
          </tr>
        </thead>
        <tbody>
          {lesNotes.map((nt, index) => (
            <tr key={index}>
              <td>{nt.numNote}</td>
              <td>{nt.module}</td>
              <td>{nt.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
