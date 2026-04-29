import { createSlice } from "@reduxjs/toolkit";
import TutorialDataService from "../services/TutorialService";

const initialStatee = {
  articles: [
   { "id": 1, "title": "titre1",  "description": "desc1", "published": false}
]
};
let nextId = 2

export const articleSlice = createSlice({
  name: 'article',
  initialStatee,

  reducers: {
    addItemToBasket: (state, action) => {
      console.log('in')
      state.articles = [...state.articles, {id: nextId, name: action.payload.name}]
      nextId += 1
    },
    removeItemFromBasket: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload.id)
    },
  },
});

export const { addItemToBasket, removeItemFromBasket } = basketSlice.actions;

export const selectItems = (state) => state.basket.items;

//export default basketSlice.reducer;









//*** */
const initialState = [];

export const createTutorial = (state,action) => {
    state = [...state, action.payload]
    return res.data;
  }
;

export const retrieveTutorials = createAsyncThunk(
  "articles/retrieve",
  async () => {
    const res = await TutorialDataService.getAll();
    return res.data;
  }
);

export const updateTutorial = createAsyncThunk(
  "articles/update",
  async ({ id, data }) => {
    const res = await TutorialDataService.update(id, data);
    return res.data;
  }
);

export const deleteTutorial = createAsyncThunk(
  "articles/delete",
  async ({ id }) => {
    await TutorialDataService.remove(id);
    return { id };
  }
);

export const deleteAllTutorials = createAsyncThunk(
  "articles/deleteAll",
  async () => {
    const res = await TutorialDataService.removeAll();
    return res.data;
  }
);

export const findTutorialsByTitle = createAsyncThunk(
  "articles/findByTitle",
  async ({ title }) => {
    const res = await TutorialDataService.findByTitle(title);
    return res.data;
  }
);

const tutorialSlice = createSlice({
  name: "tutorial",
  initialState,
  reducers: {
    createTutorial: (state, action) => {
      state.push(action.payload);
    },
    retrieveTutorials: (state, action) => {
      return [...action.payload];
    },
    updateTutorial: (state, action) => {
      const index = state.findIndex(tutorial => tutorial.id === action.payload.id);
      state[index] = {
        ...state[index],
        ...action.payload,
      };
    },
    deleteTutorial: (state, action) => {
      let index = state.findIndex(({ id }) => id === action.payload.id);
      state.splice(index, 1);
    },
    deleteAllTutorials: (state, action) => {
      return [];
    },
    findTutorialsByTitle: (state, action) => {
      return [...action.payload];
    },
  },
});

const { reducer } = tutorialSlice;
export default reducer;
