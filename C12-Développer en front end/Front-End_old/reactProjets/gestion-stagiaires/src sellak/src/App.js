import { BrowserRouter, Routes, Route} from "react-router-dom";
import NavBar from "./components/NavBar";
import Acceuil from './components/Acceuil';
import StgList from "./components/StgList";
import StgAdd from "./components/StgAdd"

function App() {
  return (
    <div className="App">
      <NavBar />
      <BrowserRouter>
        <Routes>
          <Route exact path="/" element={<Acceuil />} />
          <Route path="/listStg" element={<StgList/>} />
          <Route path="/addStg" element={<StgAdd/>} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
