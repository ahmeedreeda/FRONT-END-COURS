import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeStg } from './stagiairesSlice';
import StgAdd from './StgAdd';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { FaBeer, GoArchive } from "@react-icons/all-files/go/GoArchive";

export default function StgList() {
  // const lesStagiaires = useSelector(state => state.stagiairesR.stagiaires);
  // { console.log("stgs---:", lesStagiaires) }
  const [stagiaires, setStagiaires] = useState([]);

  const dispatch = useDispatch();
  const baseURL = "http://localhost:3500/stagiaires";
  useEffect(() => {
    const chargeStgs = async () => {
      try {
        const response = await axios.get(baseURL);
        console.log("axios:", response);
        setStagiaires(response.data);
     }
    catch (err) {
        if (err.response) {
          console.log(err.response.data);
          console.log(err.response.status);
          console.log(err.response.headers);
        } else {
          console.log("Erreur: ", err.message);
        }

      }
      
    }
    chargeStgs();
  }
    , []);
  { console.log("stgs---:", stagiaires) }

  return (
    <div className='row m-5'>
      <h3> Lets go for a <GoArchive />? </h3>
      <StgAdd />
      {
        stagiaires.map((stg, index) => {
          return (
            <div key={index} className="card border-secondary mb-3 col-4">

              <div className="card-header fw-bold h3">{stg.nomComplete}</div>
              <div className="card-body">
                <h5 className="card-title">Numero: {stg.numero}</h5>
                <h5 className="card-title">Filier: {stg.filiere}</h5>
              </div>
              <div>
                <table className="table table-striped">
                  <thead>
                    <tr>
                      <th scope="col">Module</th>
                      <th scope="col">Note</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stg.noteModules.map((module, ind) => {
                      return (
                        <tr key={ind}>
                          <td>{module.module}</td>
                          <td>{module.moyModule}</td>
                        </tr>
                      )
                    })
                    }
                  </tbody>
                </table>
              </div>

              <button className='btn btn-danger w-50 m-auto' onClick={() => dispatch(removeStg(stg.numero))}>Supprimer</button>
            </div>

          )
        })
      }
    </div>
  )
}

