import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import {decrementer,incrementer} from './counterSlice'
//import styles from './Counter.module.css'
import compteurReducer from './compteurReducer'
export function Counter() {
  const dispatch = useDispatch()
  const count =  useSelector((state) => state.value);
 
 // const [incrementAmount, setIncrementAmount] = useState('2')

  return (
    <div>
      <div className="row">
        <button
          className="btn btn-primary"
          aria-label="Increment value"
          onClick={() => dispatch({type: 'incrementer'})}
        >
          +
        </button>
        <span>{count}</span>
        <button
          className="btn btn-secondary"
          aria-label="Decrement value"
          onClick={() => dispatch({type: 'decrementer'})}
        >
          -
        </button>
      </div>
      {/* omit additional rendering output here */}
    </div>
  )
}