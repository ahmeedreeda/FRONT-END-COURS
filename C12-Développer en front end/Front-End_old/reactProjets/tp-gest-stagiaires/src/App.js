import { BrowserRouter, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.css";
import NavBar from "./NavBar";
import StgList from "./StgList";

import Acceuil from "./Acceuil";
import StgAdd from "./StgAdd";
import Header from "./Header";
import Footer from "./Footer";
function App() {
  return (
    <div className="App">
      <Header />
      <NavBar />

      <BrowserRouter>
        <Routes>
          <Route exact path="/" element={<Acceuil />} />
          <Route path="/listStg" element={<StgList />} />
          <Route path="/listStg" element={<StgList />} />
          <Route path="/addStg" element={<StgAdd />} />
        </Routes>
      </BrowserRouter>
      <Footer />
    </div>
  );
}

export default App;
