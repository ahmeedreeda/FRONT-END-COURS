function AffichageResultat(props) {
  
    const Produits =  props.tableRes;
    return (
      <div className="bg-warning w-50">
        <h2>Le composant ResultatList</h2>
        <h3>mot de recherche: {props.mt}</h3>
        <hr/>
      <table className="table table-striped">
          <tr>
            <td>Nom</td>
            <td>Type</td>
          </tr>
      
        {
           Produits.map((produit,index )=> 
            <tr key={index}>
                            <td>{produit.nom}</td> 
                            <td>{produit.type}</td>
            </tr> 
           )
        }  
       </table>
       </div>
    );
  }
  
  export default AffichageResultat;
  