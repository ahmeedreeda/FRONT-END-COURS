import axios from "axios";
import React from "react";
import { useDispatch } from "react-redux";
import { addPays } from "./store";

const baseURL = "http://localhost:3000/pays";

export default function Q7() {
    const [pays, setPays] = React.useState(null);
    const dispatch = useDispatch();
    React.useEffect(() => {
        axios.get(baseURL).then((response) => {
            setPays(response.data);
           
            console.log(pays);
        });
    }, []);
    pays.map((pay) => {
        dispatch(addPays(pay));  
     });
    if (!pays) return null;

    return (
        <div>
            {
               
            }

        </div>
    );
}
