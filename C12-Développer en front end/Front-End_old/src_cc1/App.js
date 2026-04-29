import logo from './logo.svg';
import './App.css';
import Ex21 from './Ex21';
function App() {
  const tab = [12, 15,62,18,36,1, 96,38, 53, 145, 28, 38,148];
 /* const tab1 = tab.filter((elm)=>elm>=50 &&  elm<=150);
  const tab2 = tab.fill(0,2,5);*/
  const ProduitTab = tab.reduce((valT, elm)=> valT*elm , 1); 
  return (
    <div className="App">
    <Ex21/>
      <header className="App-header">
      {
      //  console.log(ProduitTab)
      }
      {
    //   console.log(tab,tab1)
       
      }
      {
       // console.log(tab1)
      }
      {
        //console.log(tab2)
      }
  
       <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
       
      </header>
    </div>
  );
}

export default App;
