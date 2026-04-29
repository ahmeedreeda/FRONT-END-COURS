import axios from 'axios';
import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addStg } from './stagiairesSlice'

export default function StgAdd() {
  const [numStg, setNumStg] = useState(0);
  const [nomStg, setNomStg] = useState("");
  const [filiereStg, setFiliereStg] = useState("");
  const [notesStg, setNotesStg] = useState([]);
  const dispatch = useDispatch()
  const baseURL = "http://localhost:3500/stagiaires";

  async function handleClick() {
    const newStg = {
      numero: numStg,
      nomComplete: nomStg,
      filiere: filiereStg,
      noteModules: notesStg
    };

    try {
      let result = await axios.post(baseURL, newStg);
      console.log("result: ", result.response.data);
      dispatch(addStg(newStg));
    } catch (error) {
      console.error("errrr", error.response.data);     // NOTE - use "error.response.data` (not "error")
    }

  }
  return (
    <div className='m-5'>
      <label className="htmlm-label">NUMERO</label>
      <input type="text" className="form-control w-25" name='numero' value={numStg} onChange={(e) => setNumStg(e.target.value)} />

      <label className="form-label">NOM ET PRENOM</label>
      <input type="text" className="form-control w-25" name='nomComplete' value={nomStg} onChange={(e) => setNomStg(e.target.value)} />

      <label className="form-label">FILIER</label>
      <input type="text" className="form-control w-25" name='filier' value={filiereStg} onChange={(e) => setFiliereStg(e.target.value)} />

      <button className='btn btn-success' onClick={() => dispatch(addStg({
        numero: numStg,
        nomComplete: nomStg,
        filiere: filiereStg,
        noteModules: notesStg
      }))}>Ajouter</button>
      <button className='btn btn-success' onClick={() => handleClick()}>Ajouter</button>

    </div>
  )
}
