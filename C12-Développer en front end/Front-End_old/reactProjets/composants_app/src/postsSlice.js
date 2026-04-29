import { createSlice } from "@reduxjs/toolkit";

const initialState = [
    { id: 1, title: "titre1", content: "contenu 1" },
    { id: 2, title: "titre2", content: "contenu 2" },
]

const postSlice = createSlice({
    name: "posts",
    initialState: initialState,
    reducers: {
        postAdded:(state, action) =>{
            state.push(action.payload)
        }  
           ,
           postUpdate:(state,action)=>{
            const pst = state.find(post=>post.id===action.payload)
            pst.title=action.payload.title;
            pst.content=action.payload.content;
           },
       

    }
})
export const selectAllPosts = (state) => state.posts;
export const { postAdded } = postSlice.actions;

export default postSlice.reducer