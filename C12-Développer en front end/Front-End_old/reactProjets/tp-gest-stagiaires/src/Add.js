import { useState } from "react";

function Add(props){
    const t=props.tab;
    const [list,setList]=useState(t);

    const [nom,setNom]=useState('');
    const [prenom,setPrenom]=useState('');
    const [id,setId]=useState('');


    function handlerChange1(e){
        setNom(e.target.value);
    }
    function handlerChange2(e){
        setPrenom(e.target.value);
    }
    function handlerChange3(e){
        setId(e.target.value);
    }
    function handlerClick(){
        const newll=list.concat({id,nom,prenom});
        setList(newll);
        setNom('');
        setPrenom('');
        setId('')
    }
    return(
        <div >
         id    <input type="text" value={id} onChange={handlerChange3}/>
          
         nom       <input type="text" value={nom} onChange={handlerChange1}/>
        prenom       <input type="prenom" value={prenom} onChange={handlerChange2}/>
                <button type="button" value="cc" onClick={handlerClick}>Add</button>
                  {list.map((key,val)=>{
                    <ul key={key}>
                        <li>{val.id}</li>
                        <li>{val.nom}</li>
                        <li>{val.prenom}</li>

                    </ul>
                  })}
           
        </div>
    )
}
export default Add;