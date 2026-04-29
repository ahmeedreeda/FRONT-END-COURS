import React from "react";
export default function ResultatList(props) {
  return (
    <div className="child">
      <h1>composant ResultatList</h1>
      {props.resultats.length === 0 ? (
        <p>pas de resultats</p>
      ) : (
        <div className="list">
          <ul>
            {props.resultats.map((item) => {
              return <li key={item.nom}>{item.nom}</li>;
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
