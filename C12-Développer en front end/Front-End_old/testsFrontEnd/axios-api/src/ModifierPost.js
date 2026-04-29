/* ********** Modifier *****requête PUT******* */
import logo from './logo.svg';
import './App.css';
import axios from "axios";
import  {useState} from "react";
import 'react-bootstrap';
const baseURL = "https://jsonplaceholder.typicode.com/posts/1";
function ModifierPost() {
    axios
      .put(`${baseURL}`, {
        title: "Hello World!",
        body: "This is an updated post."
      })
      .then((response) => {
        setPost(response.data);
      });

return(<div>

</div>
    
);


  }
