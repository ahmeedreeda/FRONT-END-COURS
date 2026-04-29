import { createSlice, configureStore } from "@reduxjs/toolkit";
import logo from './logo.svg';

const initialState = [
  {
    code: "mr",
    name: "maroc",
    continent: "afrique",
    surfaceArea: 254300,
    image: logo,
    indepYear: 1956,
    population: 40000000,
    cities: [
      {
        name: "rabat",
        district: "rabat sallé",
        population: 325146,
        capital: true,
      },
      {
        name: "casa",
        district: "casa-settat",
        population: 63524174,
        capital: false,
      },
      {
        name: "tanger",
        district: "tanger nord",
        population: 635241,
        capital: false,
      },
      {
        name: "fes",
        district: "fes meknes",
        population: 632541,
        capital: false,
      }
    ],
  },
  {
    code: "tn",
    name: "Tunisie",
    continent: "afrique",
    surfaceArea: 254300,
    image: "./logo.svg",
    indepYear: 1956,
    population: 4867887,
    cities: [
      {
        name: "ville tn1",
        district: "rabat-sallé",
        population: 400000,
        capital: true,
      }, {
        name: "ville tn2",
        district: "dist tn",
        population: 8002525,
        capital: true,
      }
    ],
  },
  {
    code: "es",
    name: "Espagne",
    continent: "Europe",
    surfaceArea: 254300,
    image: "./logo.svg",
    indepYear: 1956,
    population: 40000000,
    cities: [
      {
        name: "madrid",
        district: "dist mad",
        population: 63584,
        capital: true,
      },
    ],
  },
  {
    code: "fr",
    name: "france",
    continent: "Europe",
    surfaceArea: 254300,
    image: "./logo.svg",
    indepYear: 1956,
    population: 40000000,
    cities: [
      {
        name: "paris",
        district: "paris fr",
        population: 84576,
        capital: true,
      },
    ],
  },
  {
    code: "ca",
    name: "Canada",
    continent: "Amerique",
    surfaceArea: 254300,
    image: "./logo.svg",
    indepYear: 1970,
    population: 767678778,
    cities: [
      {
        name: "otawa",
        district: "otawa ca",
        population: 36254,
        capital: true,
      },
    ],
  },
];
/* slice pays*/
const paysSlice = createSlice({
  name: "pays",
  initialState: initialState,
  reducers: {
    /* ajouter un pays*/
    addPays: (state, action) => {
      const unPays = {
        code: "mr",
        name: "maroc",
        continent: "afrique",
        surfaceArea: 254300,
        image: "./logo.svg",
        indepYear: 1980,
        population: 40000000,
        cities: [
          {
            name: "rabat",
            district: "rabat-sallé",
            population: 400000,
            capital: true,
          },
        ],
      };
      state.push(unPays);
    },
    /* modifier un pays*/
    updatePays: (state, action) => {
      const paysAmodifier = state.find((py) => py.code === action.payload.code);
      paysAmodifier.name = "pays1";
      paysAmodifier.continent = "continent1";
      paysAmodifier.surfaceArea = 52418754;
      paysAmodifier.image = "./logo.svg";
      paysAmodifier.indepYear = 1960;
      paysAmodifier.cities = [
        {
          name: "ville1",
          district: "district1",
          population: 63254,
          capital: true,
        },
      ];
    },
    /* suppression d'un pays*/
    delPays: (state, action) => {
      state = state.filter((py) => py.code !== action.payload.code);
    },
    //add ville
    addVille: (state, action) => {
      console.log(action.payload[0]);
      const index = state.findIndex((p) => p.code === action.payload[0]);
      const villeAmodifier = state[index].cities.find(v => v.name === action.payload[1].name);
      if (villeAmodifier) {
        villeAmodifier.population = action.payload[1].population;
      }
      else {
        state[index].cities.push(action.payload[1]);
      }


    }
  },
});
export const { addPays, updatePays, delPays, addVille } = paysSlice.actions;
//creation du store
export const store = configureStore({
  reducer: {
    pays: paysSlice.reducer,
  },
});
