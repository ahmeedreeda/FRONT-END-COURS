/*import logo from './logo.svg';*/
import './App.css';
import 'bootstrap/dist/css/bootstrap.css'
import AffichageResultat from './AffichageResultat';
import ChercheBarre from './ChercheBarre';
import { useState } from 'react';

const list=[ 
  {nom:"banane",type:"fruit"}, {nom:"orange",type:"fruit"}, 
  {nom:"pomme",type:"fruit"}, {nom:"raisins",type:"fruit"}, 
  {nom:"kiwi",type:"fruit"}, {nom:"tomate",type:"legume"}, 
  {nom:"carotte",type:"legume"}, {nom:"pomme de terre",type:"legume"}, 
  {nom:"navet",type:"legume"}, {nom:"poivron",type:"legume"} 
]


function App() {
     const [tRes, setTres] = useState([]);
     const [motRecherche,setMotRecherche] = useState('');
    /*fonction de recherche par type*/

     function rechercherApp(letype){
     
       setMotRecherche(letype);
        setTres(list.filter( function(elm){
          return elm.type.toUpperCase() === letype.toUpperCase()
     } ));
       
    }


  return (
    <div className="App">
      <header className="App-header">
          <p className='bg-success'>
            Communication Parent-fils et Fils-parent.
          </p>
          <h1>Composant App</h1>

          <ChercheBarre    fctRecherche={rechercherApp}/>
          <hr/>
          <p>Le type: Legume</p>
          
          <hr/>
          
          <AffichageResultat mt={motRecherche} tableRes = {tRes} />
      </header>
    </div>
  );
}

export default App;
