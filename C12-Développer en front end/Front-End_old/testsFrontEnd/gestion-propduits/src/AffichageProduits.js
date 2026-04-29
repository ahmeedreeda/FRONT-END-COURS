export default function AffichageProduits(props) {
    
const Produits =  props.table;
    return (
      <table>
        <thead>
          <tr>
            <th>Nom</th>
            <th>Type</th>
          </tr>
        </thead>
        <tbody>
        {
           Produits.map((produit,index )=> 
            <tr key={index}>
                            <td>{produit.nom}</td> 
                            <td>{produit.type}</td>
            </tr> 
           )
        }  
      
      
        </tbody>
      </table>
    );
  }