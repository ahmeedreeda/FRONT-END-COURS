import logo from './logo.svg';
import './App.css';
import Add from './Add';
import Update from './Update';
import { useState } from 'react';
function App() {
  const unT = [{id:"al", nom:"alami",prenom:"hassan"},{id:"ab", nom:"hassani",prenom:"hassan"},];

  //const [list, setList] = useState(unT);

  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [id, setId] = useState('');

/*
  function handlerChange1(e) {
      setNom(e.target.value);
  }
  function handlerChange2(e) {
      setPrenom(e.target.value);
  }
  */
 


  function handlerClick() {
 /*     const newll = list.concat({ id, nom, prenom });
      setList(newll);
      setNom('');
      setPrenom('');
      setId('')

*/
  }


  return (
    <div className="App">
      <Update tab={unT} />
     
  {  /* 
                list.map((elm, index) => {
                    return <ul key={index}>
                        <li>{elm.id}</li>
                        <li>{elm.nom}</li>
                        <li>{elm.prenom}</li>

                    </ul>
                })
          */  }
    </div>
  );
}

export default App;
