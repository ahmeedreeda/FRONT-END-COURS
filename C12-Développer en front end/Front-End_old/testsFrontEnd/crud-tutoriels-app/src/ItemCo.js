export default function Item(props) {
    const li=props.tt
       return(
   <div>
   <tr>
                 {
                  li.map(function(mmm){
                 return <tr> 
                    <td>{mmm.nom}</td>
                    <td>{mmm.prenom}</td>
                    <td>{mmm.tel}</td>
                   
                    </tr>
                  })
   
                 }
              </tr>
   </div>
       )
       
   }