import logo from './logo.svg';
import './App.css';
import { Counter } from './Counter';
//import { Counter } from './Counter';

function App() {

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p> Compteur avec React-Redux.   </p>
        <Counter />
      </header>
    </div>
  );
}

export default App;
