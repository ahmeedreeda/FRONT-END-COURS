import React from 'react'; 
export default class CompSelect extends React.Component { 
    constructor(props) { 
        super(props); 
        this.state = {selElmts:[]};
        this.map1 = "";
    } 
    
    handlerChange(event) { 
     
      this.setState({selElmts:event.target.selectedOptions})
      console.log(this.state.selElmts.length);
    } 
    afficher(elms){
        return elms.map((x,index) =><p key={index}>{x.innerHTML}</p> )
    }
    render() { 
   
        return ( 
           <div>
                <select multiple onChange={this.handlerChange.bind(this)}> 
                {
                    this.props.options.map(function(option, index) { 
                    return (
                        <option key={index+1} value={index+1}>{option}</option> 
                        )
                    }) 
                } 
                </select> 
                <div>
                {
                
                 this.afficher(this.state.selElmts).map(el=>el)
                  //  this.state.selElmts.map((elm)=> elm.innerHTML)

        }
           
                </div>
            </div>
        ) 
        }
     }