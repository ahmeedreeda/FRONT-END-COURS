import { useState } from "react";

function Add(props) {
    
    return (
        <div >
            id    <input type="text" value={id} onChange={handlerChange3} />

            nom       <input type="text" value={nom} onChange={(e) => handlerChange1(e)} />
            prenom       <input type="prenom" value={prenom} onChange={(e) => handlerChange2(e)} />
            <button type="button" value="cc" onClick={() => handlerClick()}>Add</button>

            {
                list.map((elm, index) => {
                    return <ul key={index}>
                        <li>{elm.id}</li>
                        <li>{elm.nom}</li>
                        <li>{elm.prenom}</li>

                    </ul>
                })
            }

        </div>
    )
}
export default Add;