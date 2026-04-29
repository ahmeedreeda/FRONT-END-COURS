import './App.css';
import React,  {useState, useEffect} from "react";
import 'react-bootstrap';
import GetPost from './GetPost';
import GetAllPosts from './GetAllPosts';

const baseURL = "https://jsonplaceholder.typicode.com/posts";

function App() {
  const [posts, setPosts] = useState([]);
 

  return (
    <div className="App">
         <p> L'API AXIOS.  </p>
        <GetPost/>
        <hr/>
        <GetAllPosts/>
     
    </div>
  )

  }
export default App;
