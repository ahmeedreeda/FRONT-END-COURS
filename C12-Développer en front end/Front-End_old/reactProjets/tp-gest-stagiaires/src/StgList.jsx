import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {removeStg} from './../app/stgSlice';
import app from "../produit-service/app";
import axios from 'axios';

export default function StgList() {

  //const stg = useSelector(state => state.stg.stagiaires);

  const stg  = app.getAllPrds();
  // axios.get('/products')
  // .then(res => {
  //   const products = res.data;
  //   this.setState({ products });
  // })



  const dispatch = useDispatch()
  return (
    <div className='row m-5'>
      {stg.map((s,i)=>{
        return (
          <div key={i} className="card border-secondary mb-3 col-4">
            <div className="card-header fw-bold h3">{s.nomComplete}</div>
            <div className="card-body">
              <h5 className="card-title">Numero: {s.numero}</h5>
              <h5 className="card-title">Filier: {s.filier}</h5>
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
                  {s.noteModules.map((m,ind)=>{
                      return(
                        <tr key={ind}>
                          <td>{m.module}</td>
                          <td>{m.moyModule}</td>
                        </tr>
                      )
                    })
                  }
                </tbody>
              </table>
            </div>
            <button className='btn btn-danger w-50 m-auto' onClick={()=> dispatch(removeStg(s.numero))}>Supprimer</button>
            </div>

        )
      })
      }
    </div>
  )
}

