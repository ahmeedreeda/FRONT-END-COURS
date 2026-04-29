import logo from './logo.svg';
import './App.css';
import StyledButton from './StyledButton';
import styled from 'styled-components';
import CompSelect from './CompSelect';

const Bouton1 = styled.button` 
color: #f0f; 
border:2px solid #5C5CFF; 
padding:10px; 
background-color:#5C5CFF; 
` 
;

const Check2 = (props)=> (<input type={props.type} defaultChecked = {props.ck} />)

const UnobjetRadio = styled(Check2)``;
const lesOptions = ["element1", "element2", "element3", "element4", "element5"];
function App() {
  return (
    <div className="App">
 <CompSelect options={lesOptions}/>
 <p>elements selectionés</p>

    <Bouton1 as="div" href="#"> un bouton stylisé</Bouton1>
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
        LES COMPOSANTS STYLISES
        </p>
        <UnobjetRadio type = "radio" ck={false}/>  kjhkjhk
        <UnobjetRadio type = "checkbox" ck={true}/> kjhkjhk
        <UnobjetRadio type = "password" ck={true}/> kjhkjhk
      </header>
     
      

    </div>
  );
}

export default App;
