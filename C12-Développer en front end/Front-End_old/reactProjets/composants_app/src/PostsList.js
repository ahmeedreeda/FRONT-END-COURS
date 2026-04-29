import { useState } from "react";
import { useSelector } from "react-redux";
import { selectAllPosts } from "./postsSlice";

const PostsList = () => {
    const [edit, setEdit] = useState(false);
    const posts = useSelector(selectAllPosts)

    const rendredPosts = posts.map((post) => (

        <article className="item" key={post.id}>

            {
                (edit) ?
                    (
                        <div>
                        <input type="text" /> <input type="text" /> <button onClick={() => setEdit(true)}>modifier</button>
                        </div>
                    
                    
                    )
                    : ( <div>
                        <label>titre </label>{post.title}
                        <label>contenu: </label> <h3> {post.content}</h3>  
                        <button onClick={() => setEdit(true)}>modifier</button>
                    </div>)
            }
           
            
        </article>

    ))
    return (
        <section className="main">
            <h2>Posts</h2>
            {rendredPosts}
        </section>
    )
}
export default PostsList