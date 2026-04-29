import { useState } from "react";

export default function Update(props) {
    const t = props.tab;

    const [list, setList] = useState(t);
    const [nom, setNom] = useState('');
    const [prenom, setPrenom] = useState('');

    function handlerChange1(e) {
        setNom(e.target.value);
    }
    function handlerChange2(e) {
        setPrenom(e.target.value);
    }
    function handlerClick2(id) {

        // const listItems = list.map((item) => item.id === id ? { ...item, nom: nom, prenom: prenom } : item);
        //setList(listItems)

        //ou bien
        const listItems = list.map((item) => {
            if (item.id === id) {
                return { ...item, nom: nom, prenom: prenom }
            }
            else
                return item;
        });

        setList(listItems)
    }


    return (
        <div>

            nom       <input type="text" value={nom} onChange={(e) => handlerChange1(e)} />
            prenom    <input type="prenom" value={prenom} onChange={(e) => handlerChange2(e)} />
            <ul>
                {
                    list.map((elm, index) => (
                        (<li key={index} style={{ color: "green" }}>

                            nom: <label>{elm.nom}</label> <span>-----</span>
                            prenom: <label>{elm.prenom}</label><span>-----</span>
                            <button onClick={() => handlerClick2(elm.id)} >update</button><br />
                        </li>)
                    ))

                }
            </ul>

        </div>
    )
}