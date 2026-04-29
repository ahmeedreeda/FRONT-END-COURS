import './App.css';
import axios from "axios";
import  {useState, useEffect, Fragment} from "react";
import 'react-bootstrap';
const baseURL = "https://jsonplaceholder.typicode.com/posts/1";

export default function GetPost() {
  const [post, setPost] = useState();

function getpost(){
    /* ********* recuperer  ****** requête GET ****** */
    axios
    .get(baseURL)
    .then((response) => {
      setPost(response.data);
    });
  }
  return(
    <Fragment> {
      (post)?
    <div>
      <h3>User ID: {post.userID}</h3>
      <h2>ID Post: {post.id}</h2>
      <p>{post.title}</p>
    </div>
    :"Rien A Afficher"
      }
    <input type="text" value={idp} onChange={(e)=>set}/>
    <button className="btn btn-outline-dark ms-5" onClick={getpost}>Afficher Post</button>
   <hr></hr>
    <div>
      modifier

    </div>
    </Fragment>
  )

}