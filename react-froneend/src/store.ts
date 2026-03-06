import { configureStore, createSlice } from '@reduxjs/toolkit'
const userSlice = createSlice({
  name: 'veb',
  initialState: {},
  reducers: {
    updtae: (state, ation) => {
      console.log('from store')
      return { main: ation.payload, l: true }
    },
    signout: (state, action) => {
      return {}
    }
  }
})



export const { updtae, signout } = userSlice.actions
export const store = configureStore({
  reducer: {
    userSlice: userSlice.reducer
  }
})
