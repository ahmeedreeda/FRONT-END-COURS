import axios from 'axios'
import React, { useState, useEffect } from 'react'


function FindEquipes() {
  // const [equipe, setEquipe] = useState({ name: "", contry: "" })//
  const [equipess, setEquipess] = useState([])//
  const [name, setName] = useState("");
  const [contry, setContry] = useState("");
  const [lesEquipes, setLesEquipes] = useState([]);
  const [champRech, setChampRech] = useState("");
  useEffect(() => {
    axios.get(`http://127.0.0.1:9000/api/v1/equipes`)
      .then(equipes => {
        setLesEquipes(equipes.data);
        console.log(equipes.data);

      })
      .catch(err => console.log(err))
  }, [])
  // const find = () => {

  //   let equipeTrouve = lesEquipes.find(equipe => equipe.name.toLowerCase() === name.toLowerCase())

  //   if (equipeTrouve === undefined) return;
  //   setEquipe(equipeTrouve);
  //   console.log(equipeTrouve);
  // }
  const findCountry = () => {
    let equipesTrouves = [];
    if (champRech === "") {
      equipesTrouves = lesEquipes
    }
    else {
      if (champRech === "contry") {
        equipesTrouves = lesEquipes.filter(equipe => equipe.contry.toLowerCase() === contry.toLowerCase());
        console.log("champ contry");
      }
      else {
        equipesTrouves = lesEquipes.filter(equipe => equipe.name.toLowerCase() === name.toLowerCase())
        console.log("champ name");

      }
    }
    if (equipesTrouves === undefined) return;
    setEquipess(equipesTrouves);
  }
  return (
    <div>
      <div className='my-2 mx-auto'><a href="/"> Go Back </a></div>

      <input type="text" value={name} onChange={(e) => { setName(e.target.value) }} placeholder="insert something" className="form-control" /><br />
      <button onClick={() => { setChampRech("name"); findCountry() }} className="btn btn-info">Search</button>
      <input type="text" value={contry} onChange={(e) => { setContry(e.target.value) }} placeholder="tapez un pay" className="form-control" /><br />
      <button onClick={() => { setChampRech("contry"); findCountry() }} className="btn btn-info">Search by contry</button>
      <div>
        {/* {/* {<span>{equipe.name}</span> - <span>{equipe.contry}</span>} */}

        {

          equipess.map((eq, index) => {
            console.log(eq)
            return <p key={index}>{eq.name.toString()}   {eq.contry}</p>
          })
        }
      </div>
    </div>
  )
}

export default FindEquipes