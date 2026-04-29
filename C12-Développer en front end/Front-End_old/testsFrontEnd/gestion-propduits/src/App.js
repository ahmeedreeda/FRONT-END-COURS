import logo from './logo.svg';
import './App.css';
import AffichageProduits from './AffichageProduits';
import RechercheComp from './RechercheComp';
const Produits = [
  {nom:"banane",type:"fruit"}, {nom:"orange",type:"fruit"}, 
  {nom:"pomme",type:"fruit"}, {nom:"raisins",type:"fruit"}, 
  {nom:"kiwi",type:"fruit"}, {nom:"tomate",type:"legume"}, 
  {nom:"carotte",type:"legume"}, {nom:"pomme de terre",type:"legume"}, 
  {nom:"navet",type:"legume"}, {nom:"poivron",type:"legume"} 
];

// recherche produits

    /*fonction de recherche par type*/

     function rechercherApp(letype){
      const [tRes, setTres] = useState([]);
      const [motRecherche,setMotRecherche] = useState('');
      
       setMotRecherche(letype);
        setTres(list.filter( function(elm){
          return elm.type.toUpperCase() === letype.toUpperCase()
     } ));
       
    }



function App() {
  return (
    <div className="App">
      
        <p>
          Gestion Produits
        </p>
        <RechercheComp />
        <AffichageProduits table = {Produits}/>
        
    </div>
  );
}

export default App;
