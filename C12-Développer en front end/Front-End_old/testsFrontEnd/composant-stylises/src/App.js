import logo from './logo.svg';
import './App.css';
import styled from 'styled-components';
import CompSelect from './CompSelect';
import MultiSelectComp from './MultiSelectComp';

const Button = styled.button`
display: inline-block;
color: palevioletred;
font-size: 1em;
margin: 1em;
padding: 0.25em 1em;
border: 2px solid palevioletred;
border-radius: 3px;
display: block;
`;

const Component = styled.div`
  color: red;
`;
const lesOptions =["element 1","element 2","element 3","element 4","element 5","element 6","element 7"];
function App() {
  const ReversedButton = props => <Button {...props} children={props.children.split('').reverse()} />
  function handelClick(){
    alert("click");
  }

  return (
    <div className="App">
      
      <CompSelect lesOps={lesOptions}/>
      <Button onClick={handelClick}>Normal Button</Button>
    <Button as={ReversedButton} onClick={handelClick}>Custom Button with Normal Button styles</Button>
    <Component
    as="h1"
    onClick={() => alert('It works!')}
    href="#"
  >
    Hello World!
  </Component>
 </div>
  );
}

export default App;
