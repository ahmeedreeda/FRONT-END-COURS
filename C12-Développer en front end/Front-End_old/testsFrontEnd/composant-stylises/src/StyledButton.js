import styled from 'styled-components'
import React from 'react';
export default function StyledButton(){

const Bouton = styled.button` 
color: #f0f; 
border:2px solid #5C5CFF; 
padding:10px; 
background-color:#5C5CFF; `

const Maliste = styled.ul` 
color: #f0f; 
background-color:#5C5CFF; 
list-style: square;
`
const MaDiv = styled.div` 
    background-color:lime; 
    border-left 10px solid green;
    width:50%;
`
const Button1 = styled.button`
  /* Adapt the colors based on primary prop */
  background: ${props => props.primary ? "palevioletred" : "white"};
  color: ${props => props.primary ? "white" : "palevioletred"};
  font-size: 1em;
  margin: 1em;
  padding: 0.25em 1em;
  border: 2px solid palevioletred;
  border-radius: 3px;
  `
  /* heritage */

  const ButtonHerite = styled(Button1)`
    border-left:8px solid blue;
  
  `
return(
    <React.Fragment>
        <MaDiv>
            <Bouton>Bouton simple</Bouton>
            <Maliste>
                <li>element 1</li>
                <li>element 1</li>
                <li>element 1</li>
            </Maliste>
            <Button1 > Btn Normal</Button1>
            <Button1 primary>Btn Primary</Button1>
            <ButtonHerite as = "a">Boutton qui avec heritant de Bouton</ButtonHerite>
        </MaDiv>
    </React.Fragment>
   
);

}