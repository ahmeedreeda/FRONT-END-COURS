import React from "react";
import './App.css';
export default class Ex2 extends React.Component{
constructor(){
    super();
    this.state = {pass:"pass", confirmPass:"confirm",infos: {nomCl:"vert", cont:""}}
    this.handelChange1=this.handelChange1.bind(this);
    this.handelChange2=this.handelChange2.bind(this);
    this.handelClick=this.handelClick.bind(this);
}
handelClick(){
(this.state.pass=== this.state.confirmPass)
?this.setState({infos:{nomCl:"vert", cont:"les deux mots de passe sont identiques"}})
:this.setState({infos:{nomCl:"rouge", cont:"les deux mots de passe doivent etre identiques"}})
}
handelChange1(e){
 this.setState({pass: e.target.value})
}
handelChange2(e){
    this.setState({confirmPass: e.target.value})
}
render(){
return(
    <div>
        <p>Mot de Passe:
        <input type="text" value={this.state.pass} onChange={this.handelChange1}></input>
        </p>
        <p>Mot de Passe:
        <input type="text" value={this.state.confirmPass} onChange={this.handelChange2}></input>
        </p>
        <button onClick={this.handelClick}>Vérifier</button>
        <p className={this.state.infos.nomCl}>{this.state.infos.cont}</p>
    </div>
   
);

}
}