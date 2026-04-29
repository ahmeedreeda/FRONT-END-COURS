import logo from './logo.svg';
import './App.css';
import { useState } from "react";
import ChercheBar from "./ChercheBar";
import ResultatList from "./ResultatList";

const list = [
  { nom: "banane", type: "fruit" },
  { nom: "orange", type: "fruit" },
  { nom: "pomme", type: "fruit" },
  { nom: "raisins", type: "fruit" },
  { nom: "kiwi", type: "fruit" },
  { nom: "tomate", type: "legume" },
  { nom: "carotte", type: "legume" },
  { nom: "pomme de terre", type: "legume" },
  { nom: "navet", type: "legume" },
  { nom: "poivron", type: "legume" },
];

function App() {
  const [par, setPar] = useState("type");
  const [terme, setTerme] = useState("legume");
  const [resultas, setResultas] = useState([]);

  function onChercheSubmitApp(par, terme) {
    setPar(par);
    setTerme(terme);
    setResultas(
      list.filter((item) =>
        par === "type"
          ? item.type.toUpperCase() === terme
          : item.nom.toUpperCase() === terme
      )
    );
  }
  return (
    <div className="App App-header">
      <h1>Composant App</h1>
      <ChercheBar onChercheSubmit={onChercheSubmitApp} />
      <div>
        <p>
          Recherche Par:
          <span style={{ color: "rgb(36, 44,33)", fontWeight: "bold" }}>
            {par}
          </span>
        </p>
        <p>
          Terme de recherche:
          <span style={{ color: "rgb(36, 44,33)", fontWeight: "bold" }}>
            {terme}
          </span>
        </p>
      </div>
      <ResultatList resultats={resultas} />
    </div>
  );
}

export default App;
