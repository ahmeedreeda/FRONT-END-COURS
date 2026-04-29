import { useState } from "react";
import { FaTrashAlt } from 'react-icons/fa';

const Content = ({items, handleCheck, handleDelete}) => {
  

    return (
        <main className="main">
            {
                items.length?(<ul>
                    {
                        items.map((item) => (
                            <li className="item" key={item.id}>
                                <input type="checkbox" onChange={()=>handleCheck(item.id)} checked={item.checked}></input>
                                <label onDoubleClick={()=>handleCheck(item.id)}>{item.item}</label>
                                <FaTrashAlt role="button" tabIndex="0" onClick={()=>handleDelete(item.id)}/>
                                <button onClick={()=>handleDelete(item.id)}>delete</button>
    
                            </li>
                        ))
                    }
                </ul>):(<p>Aucun élément</p>)
            }
            
        </main>
    )



}
export default Content;