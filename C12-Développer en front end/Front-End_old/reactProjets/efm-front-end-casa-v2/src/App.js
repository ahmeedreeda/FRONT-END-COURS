import "./App.css";
import "bootstrap/dist/css/bootstrap.css";
import { useSelector, useDispatch } from "react-redux";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Menu from "./Menu";
import Q3 from "./Q3";
import Q4 from "./Q4";
import Q5 from "./Q5";
import Q6 from "./Q6";
import Q7 from "./Q7";
import Home from "./Home";
import NotFound from "./NotFound";

function App() {
  return (
    <div className="App container bg-info">
     
      <p className="bg-warning">TP REACT-REDUX-REDUX-toolKit</p>
      <Menu />
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/question3/:annee" element={<Q3 />} />
        <Route path="/question3" element={<Q3 />} />
        <Route path="/question4" element={<Q4 />} />

        <Route path="/question5" element={<Q5 />} />

        <Route path="/question6" element={<Q6 />} />
        <Route path="/question7" element={<Q7 />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
