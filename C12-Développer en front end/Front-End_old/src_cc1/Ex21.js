import React from "react";
import './App.css';
export default class Ex21 extends React.Component{
constructor(){
    super();
    this.state = {pass:"pass", confirmPass:"confirm",infos: {nomCl:"vert", cont:""}}
    this.handelChange=this.handelChange.bind(this);
    this.handelClick=this.handelClick.bind(this);
    this.ok = "les deux mots de passe sont identiques";
    this.non = "les deux mots de passe doivent etre identiques";
}
handelClick(){
(this.state.pass=== this.state.confirmPass)
?this.setState({infos:{nomCl:"vert", cont:this.ok}})
:this.setState({infos:{nomCl:"rouge", cont:this.non}})
}
handelChange(e){
    (e.target.id=== "pass") 
    ? this.setState({pass: e.target.value})
    :this.setState({confirmPass: e.target.value})
}

render(){
return(
    <div>
        <p>Mot de Passe:
        <input type="text" id="pass" value={this.state.pass} onChange={this.handelChange}></input>
        </p>
        <p>Mot de Passe:
        <input type="text" id="confirmPass" value={this.state.confirmPass} onChange={this.handelChange}></input>
        </p>
        <button onClick={this.handelClick}>Vérifier</button>
        <p className={this.state.infos.nomCl}>{this.state.infos.cont}</p>
    </div>
   
);

}
}