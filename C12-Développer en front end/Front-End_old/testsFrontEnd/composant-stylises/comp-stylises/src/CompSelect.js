import React from 'react'; 

export default class CompSelect extends React.Component { 
    constructor(props) { 
        super(props); 
        this.state = {selElmts:[]};
        this.map1 = "";
    } 
    
    handleChange = (e) => {
        let value = Array.from(e.target.selectedOptions, option => option.text);
        this.setState({selElmts: value});
      }
  
    render() { 
   
        return ( 
           <div>
                <select multiple onChange={this.handleChange.bind(this)}> 
                {
                    this.props.lesOps.map(function(option, index) { 
                    return (
                        <option key={index+1} value={index+1}>{option}</option> 
                        )
                    }) 
                } 
                </select> 
                <div className='alert alert-primary w-50 m-auto'>
                    {this.state.selElmts.map((el,index)=><p key={index}>{el}</p>)}
               </div>
               <div className='alert alert-primary w-25 m-auto'>
                {this.state.selElmts.join(', ')}
               </div>
              
                
            </div>
        ) 
        }
     }