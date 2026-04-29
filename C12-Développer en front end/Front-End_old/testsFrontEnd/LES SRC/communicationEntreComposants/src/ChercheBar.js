import React, { useState } from "react";
import "./App.css";

export default function ChercheBar(props) {
  const [term, setTerm] = useState("");
  const [par, setPar] = useState("type");

  function onChercheSubmitBar(event) {
    event.preventDefault();
    props.onChercheSubmit(par, term);
  }
  return (
    <div className="child">
      <form onSubmit={(event) => onChercheSubmitBar(event)}>
        <h2>composant ChercheBar</h2>
        <div>
          <label>Entrer le mot clé de recherche:</label>
          <input
            type="text"
            value={term}
            onChange={(event) => setTerm(event.target.value.toUpperCase())}
          />
          <div>
            <label>rechercher par:</label>
            <input
              type="radio"
              value={par}
              name="rd"
              onChange={(event) => setPar(event.target.checked ? "type" : null)}
            />
            Type
            <input
              type="radio"
              value={term}
              name="rd"
              onChange={(event) => setPar(event.target.checked ? "nom" : null)}
            />
            Nom
          </div>
        </div>
        <button type="submit">chercher</button>
      </form>
    </div>
  );
}
