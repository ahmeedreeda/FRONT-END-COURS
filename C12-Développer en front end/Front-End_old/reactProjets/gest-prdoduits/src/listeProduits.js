import { useSelector, useDispatch } from "react-redux";
import { ajouterProduit, store, supprimerProduit } from "./store";
import { useEffect, useState } from "react";
import axios from "axios";

export const ListProduits = (props) => {

  const [idPrd, setIdPrd] = useState("");
  const [nomPrd, setNomPrd] = useState("");
  const [produits, setProduits] = useState([]);
  const lesproduits = useSelector((state) => state.prodRed);
  const dispatch = useDispatch();
  const baseURL = "https://localhost/posts";
  useEffect(() => {
    axios.get(baseURL).then((response) => {
      setProduits(response.data);
    });
  }, []);

  return (
    <>
      ID produit:
      <input type="text" onChange={(e) => setIdPrd(e.target.value)} />
      <br />
      <label>Nom produit:</label>
      <input type="text" onChange={(e) => setNomPrd(e.target.value)} />
      <br />

      <button onClick={() => dispatch(ajouterProduit({ id: idPrd, nom: nomPrd }))}>
        Ajouter
      </button>
      <br />

      <button onClick={() => dispatch(supprimerProduit({ id: idPrd, }))}>
        supprimer
      </button>
      <hr />

      <ul>
        {lesproduits.map((p, index) => (
          <li key={index}> {p.nom}</li>
        ))}
      </ul>
    </>
  );
};
