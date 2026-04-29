import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addStg } from '../app/stgSlice'

export default function StgAdd() {
  const [Stg,setStg] = useState({
    numero:"",
    nomComplete:"",
    filier:"",
    noteModules:[]
  })
  const dispatch = useDispatch()
  const handleChange =(e)=> setStg({...Stg,[e.target.name]:e.target.value})
  return (
    <div className='m-5'>
      <label className="htmlm-label">NUMERO</label>
      <input type="text" className="form-control w-25" name='numero' onChange={handleChange}/>

      <label className="form-label">NOM ET PRENOM</label>
      <input type="text" className="form-control w-25" name='nomComplete' onChange={handleChange}/>

      <label className="form-label">FILIER</label>
      <input type="text" className="form-control w-25" name='filier' onChange={handleChange}/>

      <button className='btn btn-success' onClick={()=> dispatch(addStg(Stg)) }>Ajouter</button>
    </div>
  )
}
