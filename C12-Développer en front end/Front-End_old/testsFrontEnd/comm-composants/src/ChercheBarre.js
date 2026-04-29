import { useState } from "react";


function ChercheBarre(props) {
    const [motCle, setMotCle] = useState();

        function handelClick(){
            props.fctRecherche(motCle);
        }
        function handelChange(e){
            setMotCle(e.target.value);
        }


    return (
      <div className="bg-warning w-50">
        <h1>Le composant ChercheBarre</h1>
        Entrer le mot cle de recherche:<br/>
        <input type="text" value={motCle} onChange={handelChange}/><br/>
        <button onClick={handelClick}> Chercher</button>
      
      
      </div>
    );
  }
  
  export default ChercheBarre;
  