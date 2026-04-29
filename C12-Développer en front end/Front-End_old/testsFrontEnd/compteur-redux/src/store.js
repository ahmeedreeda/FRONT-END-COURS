import { configureStore } from '@reduxjs/toolkit'

import compteurReducer from './compteurReducer'


export default configureStore({
  reducer:
  compteurReducer
  ,
})
