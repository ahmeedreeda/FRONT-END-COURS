import { useDispatch } from "react-redux";
import { postAdded } from "./postsSlice";
import { useState } from "react";
import { nanoid } from "@reduxjs/toolkit";


const AddPostForm = () => {
    //const [id, setId] = useState(0);
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const dispatch = useDispatch();

    const onTitleChange = (e) => setTitle(e.target.value);
    const onContentChange = (e) => setContent(e.target.value);

    const onSavePostClick = () => {
        if (title && content) {
            dispatch(
                postAdded({
                    id:nanoid(), 
                    title, 
                    content
                })
            )
            
            setTitle('')
            setContent('')
        }
    }

    return (
        <section>
            <h2>Add New Post</h2>
            <form>
                <label htmlFor="postTitle" > Post Title:</label>
                <input type="text"
                    name="postTitle"
                    id="postTitle"
                    value={title}
                    onChange={onTitleChange}
                ></input>
                <label htmlFor="postContent" > Post Content:</label>
                <textarea
                    name="postContent"
                    id="postContent"
                    value={content}
                    onChange={onContentChange}
                />
                <button type="button" onClick={() => onSavePostClick()}>Ajouter post</button>
            </form>
        </section>
    )
}
export default AddPostForm;