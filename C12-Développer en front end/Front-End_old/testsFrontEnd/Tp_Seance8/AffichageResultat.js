function AffichageResultat(props) {
    const T = props.tableRes;
    return (
      <div className="bg-warning">
        <h1>Le composant ResultatList</h1>
        <h1>mot de recherche: {props.mt}</h1>
        <ul>
            {
                T.map(function(elm, index){
                   return <li key={index}>{elm.nom}</li>
                })
            }
  
        </ul>
      </div>
    );
  }
  
  export default AffichageResultat;
  