import './App.css';
import axios from "axios";
import  {useState, useEffect} from "react";
import 'react-bootstrap';
const baseURL = "https://jsonplaceholder.typicode.com/posts";
export default function GetAllPosts() {
const [post, setPost] = useState()
const [posts, setPosts] = useState([])

function getAll()
{
    axios.get(baseURL)
        .then( res => setPosts(res.data))
}
function deletAll()
{
    setPosts([])
}
return (
<div className='w-100'>
    
    <button className="btn btn-outline-dark ms-5" onClick={getAll}>show all</button>
    <button className="btn btn-outline-dark ms-5" onClick={deletAll}>delete all</button>
    <div className='row row-cols-sm-12 row-cols-lg-4 justify-content-center p-4'>
        {
            posts.map((elem, index) => {
                return(<div key={index} className="border overflow-hidden shadow m-4 p-4  bg-warning bg-opacity-50">
                    <h3 className="text-uppercase text-end">{elem.id}</h3>
                    <h3 className="text-uppercase text-wrap">{elem.title}</h3>
                    <p className="text-capitalize">{elem.body}</p>
                    </div>
                )})
        }
    </div>

</div>
)
    }